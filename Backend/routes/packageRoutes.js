// import express from "express";
// import { getPackages, createPackage } from "../controllers/packageController.js";

// const router = express.Router();

// router.get("/", getPackages);
// router.post("/", createPackage);

// export default router;


import express from "express";
import {
  getPackages,
  createPackage,
  getPackageById,
  updatePackage,
  deletePackage
} from "../controllers/packageController.js";

const router = express.Router();

router.get("/", getPackages);
router.post("/", createPackage);
router.get("/:id", getPackageById);
router.put("/:id", updatePackage);
router.delete("/:id", deletePackage);

export default router;
