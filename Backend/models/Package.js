// import mongoose from "mongoose";

// const packageSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   price: { type: Number, required: true },
//   duration: { type: String, required: true },
//   category: { type: String, required: true }, // Foreign, Domestic, Honeymoon, etc.
//   image: { type: String },
// });

// const Package = mongoose.model("Package", packageSchema);
// export default Package;
 

import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: String, required: true },
    image: { type: String, required: true },
    category: { 
      type: String, 
      enum: ["Foreign", "Domestic", "Honeymoon", "Adventure", "Weekend Getaway", "Family Trip"], 
      required: true 
    },
    description: { type: String }
  },
  { timestamps: true }
);

const Package = mongoose.model("Package", packageSchema);

export default Package;
