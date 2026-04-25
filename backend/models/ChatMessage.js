import mongoose from "mongoose";

const ChatMessageSchema = new mongoose.Schema({
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'ChatRoom', required: true },
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
    content: { type: String, required: true, trim: true },
    type: { type: String, enum: ['text', 'file', 'image'], default: 'text' },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Users' }],
}, { timestamps: true });

export default mongoose.model("ChatMessage", ChatMessageSchema);
