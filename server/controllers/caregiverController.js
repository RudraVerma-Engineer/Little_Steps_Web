const Caregiver = require("../models/Caregiver");
const Center = require("../models/Center");
const Provider = require("../models/Provider");

const addCaregiver = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id });
    const center = await Center.findOne({ _id: req.body.center, provider: provider._id });
    if (!center) {
      return res.status(404).json({ success: false, message: "Center not found" });
    }

    const photo = req.file ? `/uploads/${req.file.filename}` : "";

    const caregiver = await Caregiver.create({
      provider: provider._id,
      center: center._id,
      name: req.body.name,
      experienceYears: req.body.experienceYears,
      education: req.body.education,
      languages: req.body.languages ? JSON.parse(req.body.languages) : [],
      photo,
    });

    res.status(201).json({ success: true, caregiver });
  } catch (error) {
    next(error);
  }
};

const getCaregiversByCenter = async (req, res, next) => {
  try {
    const caregivers = await Caregiver.find({ center: req.params.centerId });
    res.json({ success: true, caregivers });
  } catch (error) {
    next(error);
  }
};

const deleteCaregiver = async (req, res, next) => {
  try {
    const provider = await Provider.findOne({ user: req.user._id });
    const caregiver = await Caregiver.findOneAndDelete({ _id: req.params.id, provider: provider._id });
    if (!caregiver) {
      return res.status(404).json({ success: false, message: "Caregiver not found" });
    }
    res.json({ success: true, message: "Caregiver removed" });
  } catch (error) {
    next(error);
  }
};

module.exports = { addCaregiver, getCaregiversByCenter, deleteCaregiver };
