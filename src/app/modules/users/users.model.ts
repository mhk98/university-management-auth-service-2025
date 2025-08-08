import { Schema, model, Model } from 'mongoose'
import { IUser } from './users.interface'

// Optional: Define methods or statics later
type UserModel = Model<IUser>

const userSchema = new Schema<IUser>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
)

export const User = model<IUser, UserModel>('User', userSchema)
