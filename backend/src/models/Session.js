import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema({
    problem: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        enum: ["easy", "medium", "hard"], // ✅ moved enum here
        required: true
    },
    host: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    participant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null,
    },
    status: {
        type: String, // ✅ was "Type" (capital T) - wrong
        enum: ["active", "completed"],
        default: "active", // ✅ was "" - should be "active"
    },
    callId: {
        type: String,
        default: "",
    },
}, { timestamps: true });

const Session = mongoose.model('Session', sessionSchema);

export default Session;