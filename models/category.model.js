import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 40 },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

CategorySchema.index({ user: 1, name: 1 }, { unique: true });

const categoryModel = mongoose.model("Category", CategorySchema);

export default categoryModel;
