import { Schema, model, Document, Types } from "mongoose";

export type RiskStatus = "Resolved" | "Unresolved";

export interface IRisk extends Document {
  name: string;
  description: string;
  categoryId: Types.ObjectId;
  status: RiskStatus;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

const RiskSchema = new Schema<IRisk>(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },

    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true, // important for join performance
    },

    status: {
      type: String,
      enum: ["Resolved", "Unresolved"],
      default: "Unresolved",
    },

    createdBy: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export const Risk = model<IRisk>("Risk", RiskSchema);
