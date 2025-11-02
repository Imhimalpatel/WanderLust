// import Package from "../models/Package.js";

// // GET all packages
// export const getPackages = async (req, res) => {
//   try {
//     const packages = await Package.find();
//     res.json(packages);
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// // POST new package
// export const createPackage = async (req, res) => {
//   try {
//     const { title, price, duration, category, image } = req.body;
//     const newPackage = new Package({ title, price, duration, category, image });
//     await newPackage.save();
//     res.status(201).json(newPackage);
//   } catch (error) {
//     res.status(500).json({ message: "Server Error" });
//   }
// };


// import Package from "../models/Package.js"

// @desc Get all packages
export const getPackages = async (req, res) => {
  try {
    const packages = await Package.find();
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Create a package
export const createPackage = async (req, res) => {
  const { title, price, duration, image, category, description } = req.body;

  try {
    const newPackage = new Package({ title, price, duration, image, category, description });
    await newPackage.save();
    res.status(201).json(newPackage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc Get single package by ID
export const getPackageById = async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.json(pkg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update package
export const updatePackage = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.json(pkg);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc Delete package
export const deletePackage = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndDelete(req.params.id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.json({ message: "Package deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
