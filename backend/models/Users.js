import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  telephone: { type: String, required: false, trim: true },
  entreprise: { type: String, required: false, trim: true },
  age: { type: Number, required: false },
  genre: { type: String, required: false, trim: true },
  avatar: {
    data: Buffer,
    contentType: String
  },
  password: { type: String, required: true, minlength: 6, select: false },
  role: { type: String, enum: ["super admin", "admin", "joueur"], default: "joueur" },
  actif: { type: Boolean, default: true },
  premiereConnexion: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Users", UserSchema);