require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("./config/database");
const User = require("./models/User");
const Provider = require("./models/Provider");
const Center = require("./models/Center");

const run = async () => {
  await connectDB();

  await Promise.all([User.deleteMany(), Provider.deleteMany(), Center.deleteMany()]);

  const password = await bcrypt.hash("password123", 10);

  const admin = await User.create({
    fullName: "Admin User",
    email: "admin@littlesteps.com",
    phone: "9990000000",
    password,
    role: "admin",
  });

  const providerUser = await User.create({
    fullName: "Rudra Verma",
    email: "provider@littlesteps.com",
    phone: "9990000001",
    password,
    role: "provider",
  });

  const provider = await Provider.create({
    user: providerUser._id,
    ownerName: "Rudra Verma",
    licenseNumber: "LIC-2026-001",
    verificationStatus: "approved",
  });

  const parentUser = await User.create({
    fullName: "Anita Sharma",
    email: "parent@littlesteps.com",
    phone: "9990000002",
    password,
    role: "parent",
  });

  await Center.create({
    provider: provider._id,
    centerName: "Sunshine Daycare",
    description: "A bright, nurturing space for toddlers and pre-schoolers.",
    address: "Civil Lines, Moradabad, UP",
    location: { latitude: 28.8386, longitude: 78.7733 },
    capacity: 30,
    availableCapacity: 12,
    pricing: { hourly: 150, daily: 900, monthly: 12000 },
    ageGroups: ["0-1", "1-3", "3-5"],
    facilities: ["CCTV", "Meals Included", "Outdoor Play Area", "Nap Rooms"],
    photos: [],
  });

  console.log("Seed complete. Login with:");
  console.log("  admin@littlesteps.com / password123");
  console.log("  provider@littlesteps.com / password123");
  console.log("  parent@littlesteps.com / password123");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
