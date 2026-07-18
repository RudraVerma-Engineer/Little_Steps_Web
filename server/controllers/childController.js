const Child = require("../models/Child");

const addChild = async (req, res, next) => {
  try {
    const child = await Child.create({ ...req.body, parent: req.user._id });
    res.status(201).json({ success: true, child });
  } catch (error) {
    next(error);
  }
};

const getMyChildren = async (req, res, next) => {
  try {
    const children = await Child.find({ parent: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, children });
  } catch (error) {
    next(error);
  }
};

const updateChild = async (req, res, next) => {
  try {
    const child = await Child.findOneAndUpdate(
      { _id: req.params.id, parent: req.user._id },
      req.body,
      { new: true }
    );
    if (!child) return res.status(404).json({ success: false, message: "Child not found" });
    res.json({ success: true, child });
  } catch (error) {
    next(error);
  }
};

const deleteChild = async (req, res, next) => {
  try {
    const child = await Child.findOneAndDelete({ _id: req.params.id, parent: req.user._id });
    if (!child) return res.status(404).json({ success: false, message: "Child not found" });
    res.json({ success: true, message: "Child removed" });
  } catch (error) {
    next(error);
  }
};

module.exports = { addChild, getMyChildren, updateChild, deleteChild };
