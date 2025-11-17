import mongoose from "mongoose";

const CompanySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add a name"],
      trim: true,
    },
    industry: {
      type: String,
      required: [true, "Please add an industry"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Please add a location"],
      trim: true,
    },
    foundedYear: {
      type: Number,
      required: [true, "Please add a founding year"],
    },
    description: {
      type: String,
      required: [true, "Please add a description"],
    },
  },
  {
    timestamps: true,
  }
);

// Create text index for name search
CompanySchema.index({ name: "text", industry: 1, location: 1 });

export default mongoose.model("Company", CompanySchema);
