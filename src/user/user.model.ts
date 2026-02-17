import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcrypt"

export interface UserDocument extends Document {
  name: string;
  password: string;
  roles: string[];
  createdAt: string;
  updatedAt: string;
}

const userSchema : Schema = new Schema<UserDocument>(
  {
    name: { 
        type: String,
        required: true 
    },
    password: {
        type: String, 
        required: true 
    },
    roles: {
      type: [String],
      default: ["USER"],
      required: true
    }
  },
  { timestamps: true }
);

const UserModel = mongoose.model<UserDocument>("User", userSchema);

userSchema.pre("save", async function (this: UserDocument) {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});


export default UserModel;
