import { chatClient, streamClient, isStreamAvailable } from "../lib/Stream.js";
import Session from "../models/Session.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { logger } from "../config/logger.js";

export const createSession = asyncHandler(async (req, res) => {
  const { problem, difficulty } = req.body;
  const userId = req.user._id;
  const streamUserId = userId.toString();

  if (!problem || !difficulty) {
    throw new ApiError(400, "Problem and difficulty are required");
  }

  const callId = `session_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  const session = await Session.create({ problem, difficulty, host: userId, callId });

  // Stream integration with error resilience
  if (isStreamAvailable()) {
    try {
      await streamClient.video.call("default", callId).getOrCreate({
        data: {
          created_by_id: streamUserId,
          custom: { problem, difficulty, sessionId: session._id.toString() },
        },
      });

      const channel = chatClient.channel("messaging", callId, {
        name: `${problem} Session`,
        created_by_id: streamUserId,
        members: [streamUserId],
      });
      await channel.create();
    } catch (streamError) {
      logger.error("Stream session initialization warning", streamError);
    }
  }

  res.status(201).json({ session });
});

export const getActiveSessions = asyncHandler(async (req, res) => {
  const sessions = await Session.find({ status: "active" })
    .select("-callId")
    .populate("host", "name profileImage")
    .populate("participant", "name profileImage")
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();

  res.status(200).json({ sessions });
});

export const getMyRecentSessions = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const sessions = await Session.find({
    status: "completed",
    $or: [{ host: userId }, { participant: userId }],
  })
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();

  res.status(200).json({ sessions });
});

export const getSessionById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const session = await Session.findById(id)
    .populate("host", "name profileImage")
    .populate("participant", "name profileImage")
    .lean();

  if (!session) {
    throw new ApiError(404, "Session not found");
  }

  // Only the two people in the session need the call ID
  const userId = req.user._id.toString();
  const isMember = [session.host, session.participant].some((p) => p?._id.toString() === userId);
  if (!isMember) delete session.callId;

  res.status(200).json({ session });
});

export const joinSession = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;
  const streamUserId = userId.toString();

  const session = await Session.findById(id);
  if (!session) {
    throw new ApiError(404, "Session not found");
  }

  if (session.status !== "active") {
    throw new ApiError(400, "Cannot join a completed session");
  }

  if (session.host.toString() === userId.toString()) {
    throw new ApiError(400, "Host cannot join their own session as participant");
  }

  if (session.participant) {
    throw new ApiError(409, "Session is full");
  }

  // Atomic update to prevent race conditions from concurrent join requests
  const updatedSession = await Session.findOneAndUpdate(
    { _id: id, status: "active", participant: null, host: { $ne: userId } },
    { $set: { participant: userId } },
    { new: true }
  )
    .populate("host", "name profileImage")
    .populate("participant", "name profileImage");

  if (!updatedSession) {
    throw new ApiError(409, "Session is full or unavailable");
  }

  if (isStreamAvailable()) {
    try {
      const channel = chatClient.channel("messaging", updatedSession.callId);
      await channel.addMembers([streamUserId]);
    } catch (streamError) {
      logger.warn("Stream addMembers warning", streamError.message);
    }
  }

  res.status(200).json({ session: updatedSession });
});

export const endSession = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  const session = await Session.findById(id);
  if (!session) {
    throw new ApiError(404, "Session not found");
  }

  if (session.host.toString() !== userId.toString()) {
    throw new ApiError(403, "Only the host can end the session");
  }

  if (session.status === "completed") {
    throw new ApiError(400, "Session is already completed");
  }

  // Cleanup Stream resources gracefully
  if (isStreamAvailable() && session.callId) {
    try {
      const call = streamClient.video.call("default", session.callId);
      await call.delete({ hard: true });
    } catch (e) {
      logger.warn("Stream video delete warning", e.message);
    }

    try {
      const channel = chatClient.channel("messaging", session.callId);
      await channel.delete();
    } catch (e) {
      logger.warn("Stream chat delete warning", e.message);
    }
  }

  session.status = "completed";
  await session.save();

  res.status(200).json({ session, message: "Session ended successfully" });
});