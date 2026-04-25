import mongoose from "mongoose";

const ChatRoomSchema = new mongoose.Schema({
    name: { type: String, trim: true }, // pour les groupes
    type: { type: String, enum: ['direct', 'group'], default: 'direct' },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Users' }],
    lastMessage: {
        content: String,
        senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Users' },
        type: { type: String, default: 'text' },
        createdAt: Date,
    },
    groupAvatar: String,
}, { timestamps: true });

export default mongoose.model("ChatRoom", ChatRoomSchema);
