import { chatClient } from "../lib/Stream.js";

export async function getStreamToken(req, res) {
  try {
    const userId = req.user._id.toString(); // use MongoDB _id instead of clerkId

    const token = chatClient.createToken(userId);

    res.status(200).json({
      token,
      userId: userId,
      userName: req.user.name,
      userImage: req.user.profileImage, // changed from image to profileImage
    });
  } catch (error) {
    console.log("Error in getStreamToken controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}