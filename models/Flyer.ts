import mongoose, { Document, Model, Schema } from "mongoose";

export interface IFlyer extends Document {
  id: string;
  title: string;
  description?: string;
  image: string;
  startDate?: string;
  endDate?: string;
  isActive: boolean;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const flyerSchema = new Schema<IFlyer>(
  {
    id: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    image: { type: String, required: true },
    startDate: { type: String, default: "" },
    endDate: { type: String, default: "" },
    isActive: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const FlyerModel: Model<IFlyer> =
  mongoose.models.Flyer || mongoose.model<IFlyer>("Flyer", flyerSchema);

export default FlyerModel;
