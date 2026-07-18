const Center = require("../models/Center");
const Provider = require("../models/Provider");

// @desc Create a daycare center (provider only, must be approved)
const createCenter = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id });
    if (!provider) {
      return res.status(404).json({ success: false, message: "Provider profile not found" });
    }
    if (provider.verificationStatus !== "approved") {
      return res.status(403).json({
        success: false,
        message: "Your provider account must be approved by admin before creating centers",
      });
    }

    const {
      centerName,
      description,
      address,
      latitude,
      longitude,
      capacity,
      operatingHours,
      pricing,
      ageGroups,
      facilities,
    } = req.body;

    const photos = (req.files || []).map((f) => `/uploads/${f.filename}`);

    const center = await Center.create({
      provider: provider._id,
      centerName,
      description,
      address,
      location: { latitude, longitude },
      capacity,
      availableCapacity: capacity,
      operatingHours,
      pricing,
      ageGroups: ageGroups ? JSON.parse(ageGroups) : [],
      facilities: facilities ? JSON.parse(facilities) : [],
      photos,
    });

    res.status(201).json({ success: true, center });
  } catch (error) {
    next(error);
  }
};

const updateCenter = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id });
    const center = await Center.findOne({ _id: req.params.id, provider: provider._id });

    if (!center) {
      return res.status(404).json({ success: false, message: "Center not found" });
    }

    const updatable = [
      "centerName",
      "description",
      "address",
      "capacity",
      "availableCapacity",
      "operatingHours",
      "pricing",
      "ageGroups",
      "facilities",
      "isActive",
    ];

    updatable.forEach((field) => {
      if (req.body[field] !== undefined) center[field] = req.body[field];
    });

    if (req.body.latitude || req.body.longitude) {
      center.location = {
        latitude: req.body.latitude || center.location.latitude,
        longitude: req.body.longitude || center.location.longitude,
      };
    }

    if (req.files && req.files.length > 0) {
      const photos = req.files.map((f) => `/uploads/${f.filename}`);
      center.photos.push(...photos);
    }

    await center.save();
    res.json({ success: true, center });
  } catch (error) {
    next(error);
  }
};

const deleteCenter = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id });
    const center = await Center.findOneAndDelete({ _id: req.params.id, provider: provider._id });
    if (!center) {
      return res.status(404).json({ success: false, message: "Center not found" });
    }
    res.json({ success: true, message: "Center deleted" });
  } catch (error) {
    next(error);
  }
};

// @desc Public search with filters
const searchCenters = async (req, res, next) => {
  try {
    const { q, minPrice, maxPrice, ageGroup, minRating, page = 1, limit = 12 } = req.query;

    const filter = { isActive: true };

    if (q) filter.$text = { $search: q };
    if (ageGroup) filter.ageGroups = ageGroup;
    if (minRating) filter.rating = { $gte: Number(minRating) };
    if (minPrice || maxPrice) {
      filter["pricing.monthly"] = {};
      if (minPrice) filter["pricing.monthly"].$gte = Number(minPrice);
      if (maxPrice) filter["pricing.monthly"].$lte = Number(maxPrice);
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [centers, total] = await Promise.all([
      Center.find(filter)
        .populate({ path: "provider", populate: { path: "user", select: "fullName" } })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Center.countDocuments(filter),
    ]);

    res.json({
      success: true,
      centers,
      pagination: { total, page: Number(page), pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

const getCenterById = async (req, res, next) => {
  try {
    const center = await Center.findById(req.params.id).populate({
      path: "provider",
      populate: { path: "user", select: "fullName email phone" },
    });
    if (!center) {
      return res.status(404).json({ success: false, message: "Center not found" });
    }
    res.json({ success: true, center });
  } catch (error) {
    next(error);
  }
};

const getMyCenters = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id });
    const centers = await Center.find({ provider: provider._id }).sort({ createdAt: -1 });
    res.json({ success: true, centers });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCenter,
  updateCenter,
  deleteCenter,
  searchCenters,
  getCenterById,
  getMyCenters,
};
