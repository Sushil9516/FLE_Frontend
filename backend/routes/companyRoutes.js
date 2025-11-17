import express from "express";
import {
  getCompanies,
  seedCompanies,
  getCompanyFilters,
} from "../controllers/companyController.js";

const router = express.Router();

router.route("/").get(getCompanies);
router.route("/seed").post(seedCompanies);
router.route("/filters").get(getCompanyFilters); // Endpoint to get unique filter values

export default router;
