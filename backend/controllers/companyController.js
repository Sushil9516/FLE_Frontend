import mongoose from "mongoose";
import Company from "../models/Company.js";

// Centralize DB Connection
let dbConnected = false;
export const connectDB = async () => {
  if (dbConnected) {
    console.log("MongoDB already connected.");
    return;
  }
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    dbConnected = true;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export const getCompanies = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const { name, industry, location, sortBy, order } = req.query;

    // Build filter object
    const filter = {};
    if (name) {
      filter.name = { $regex: name, $options: "i" }; // Case-insensitive regex search
    }
    if (industry) {
      filter.industry = industry;
    }
    if (location) {
      filter.location = location;
    }

    // Build sort object
    const sort = {};
    if (sortBy) {
      sort[sortBy] = order === "desc" ? -1 : 1;
    } else {
      sort.name = 1; // Default sort by name ascending
    }

    // Calculate skip
    const skip = (page - 1) * limit;

    // Get total documents count
    const totalCompanies = await Company.countDocuments(filter);

    // Get companies
    const companies = await Company.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: companies.length,
      pagination: {
        page,
        totalPages: Math.ceil(totalCompanies / limit),
        totalCompanies,
      },
      data: companies,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const getCompanyFilters = async (req, res) => {
  try {
    const industries = await Company.distinct("industry");
    const locations = await Company.distinct("location");
    res.status(200).json({
      success: true,
      data: {
        industries: industries.sort(),
        locations: locations.sort(),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const seedCompanies = async (req, res) => {
  const sampleCompanies = [
    {
      name: "Innovatech",
      industry: "Technology",
      location: "San Francisco",
      foundedYear: 2015,
      description: "Cutting-edge AI solutions.",
    },
    {
      name: "GreenLeaf Organics",
      industry: "Retail",
      location: "Austin",
      foundedYear: 2018,
      description: "Organic produce and goods.",
    },
    {
      name: "QuantumBuild",
      industry: "Construction",
      location: "New York",
      foundedYear: 2010,
      description: "Sustainable urban development.",
    },
    {
      name: "FinSecure",
      industry: "Finance",
      location: "Chicago",
      foundedYear: 2012,
      description: "Personalized financial planning.",
    },
    {
      name: "AeroGlide",
      industry: "Aerospace",
      location: "Seattle",
      foundedYear: 2005,
      description: "Next-gen drone technology.",
    },
    {
      name: "HealthSync",
      industry: "Healthcare",
      location: "Boston",
      foundedYear: 2020,
      description: "Telemedicine platform.",
    },
    {
      name: "DataWeave",
      industry: "Technology",
      location: "Austin",
      foundedYear: 2016,
      description: "Big data analytics.",
    },
    {
      name: "EcoPower",
      industry: "Energy",
      location: "Denver",
      foundedYear: 2011,
      description: "Renewable energy solutions.",
    },
    {
      name: "GourmetBox",
      industry: "Retail",
      location: "Miami",
      foundedYear: 2019,
      description: "Subscription-based gourmet meals.",
    },
    {
      name: "BuildRight",
      industry: "Construction",
      location: "Dallas",
      foundedYear: 2008,
      description: "Commercial construction services.",
    },
    {
      name: "AlphaBank",
      industry: "Finance",
      location: "New York",
      foundedYear: 2000,
      description: "Investment banking.",
    },
    {
      name: "SkyHigh",
      industry: "Aerospace",
      location: "San Francisco",
      foundedYear: 2014,
      description: "Satellite imaging.",
    },
    {
      name: "MediCare+",
      industry: "Healthcare",
      location: "Chicago",
      foundedYear: 2017,
      description: "In-home care services.",
    },
    {
      name: "CodeCrafters",
      industry: "Technology",
      location: "Seattle",
      foundedYear: 2013,
      description: "Custom software development.",
    },
    {
      name: "PureVolt",
      industry: "Energy",
      location: "Austin",
      foundedYear: 2021,
      description: "Battery storage technology.",
    },
    {
      name: "The Corner Mart",
      industry: "Retail",
      location: "Boston",
      foundedYear: 2010,
      description: "Local convenience store chain.",
    },
    {
      name: "Apex Construct",
      industry: "Construction",
      location: "Miami",
      foundedYear: 2002,
      description: "Luxury high-rise builders.",
    },
    {
      name: "CreditFirst",
      industry: "Finance",
      location: "Denver",
      foundedYear: 2015,
      description: "Consumer credit services.",
    },
    {
      name: "Orbital Dynamics",
      industry: "Aerospace",
      location: "Dallas",
      foundedYear: 2018,
      description: "Rocket propulsion systems.",
    },
    {
      name: "WellnessHub",
      industry: "Healthcare",
      location: "San Francisco",
      foundedYear: 2019,
      description: "Corporate wellness programs.",
    },
    {
      name: "TechGenius",
      industry: "Technology",
      location: "New York",
      foundedYear: 2011,
      description: "IT consulting and services.",
    },
    {
      name: "Solaris",
      industry: "Energy",
      location: "Seattle",
      foundedYear: 2016,
      description: "Solar panel installation.",
    },
    {
      name: "FreshFinds",
      industry: "Retail",
      location: "Chicago",
      foundedYear: 2020,
      description: "Curated online marketplace.",
    },
    {
      name: "Foundation Co.",
      industry: "Construction",
      location: "Austin",
      foundedYear: 2013,
      description: "Residential foundations.",
    },
    {
      name: "MoneyMover",
      industry: "Finance",
      location: "Boston",
      foundedYear: 2018,
      description: "Peer-to-peer payment app.",
    },
    {
      name: "AstroLinx",
      industry: "Aerospace",
      location: "Miami",
      foundedYear: 2022,
      description: "Interplanetary communication.",
    },
    {
      name: "VitaClinic",
      industry: "Healthcare",
      location: "Denver",
      foundedYear: 2014,
      description: "Specialized medical clinics.",
    },
    {
      name: "NetSolutions",
      industry: "Technology",
      location: "Dallas",
      foundedYear: 2009,
      description: "Cloud infrastructure services.",
    },
    {
      name: "VoltEnergy",
      industry: "Energy",
      location: "San Francisco",
      foundedYear: 2017,
      description: "Smart grid management.",
    },
    {
      name: "UrbanGoods",
      industry: "Retail",
      location: "New York",
      foundedYear: 2016,
      description: "Modern home furnishings.",
    },
  ];

  try {
    // Clear existing companies
    await Company.deleteMany({});
    // Insert new sample companies
    await Company.insertMany(sampleCompanies);

    res.status(201).json({ success: true, message: "Database seeded!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};
