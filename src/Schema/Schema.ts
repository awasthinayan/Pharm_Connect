import mongoose, { Document, Schema } from "mongoose";

export default interface user extends Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  isVerified:boolean;
}

const UserSchema = new Schema<user>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    isVerified:{
      type:Boolean,
      default:false
    }
  },
  { timestamps: true },
);

export const User = mongoose.model<user>("User", UserSchema);
