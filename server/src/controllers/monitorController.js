const mongoose = require('mongoose');
const Monitor = require('../models/Monitor');
const asyncHandler = require('../utils/asyncHandler');

// Finds a monitor by id, but only if it belongs to the logged-in user.
const findOwnedMonitor = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400);
    throw new Error('Invalid monitor id');
  }
  const monitor = await Monitor.findOne({ _id: req.params.id, userId: req.user._id });
  if (!monitor) {
    res.status(404);
    throw new Error('Monitor not found');
  }
  return monitor;
};

// GET /api/monitors
const getMonitors = asyncHandler(async (req, res) => {
  const monitors = await Monitor.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(monitors);
});

// POST /api/monitors
const createMonitor = asyncHandler(async (req, res) => {
  const { name, url, intervalMinutes, expectedStatus } = req.body;
  const monitor = await Monitor.create({
    userId: req.user._id,
    name,
    url,
    intervalMinutes,
    expectedStatus,
  });
  res.status(201).json(monitor);
});

// GET /api/monitors/:id
const getMonitor = asyncHandler(async (req, res) => {
  const monitor = await findOwnedMonitor(req, res);
  res.json(monitor);
});

// PUT /api/monitors/:id
const updateMonitor = asyncHandler(async (req, res) => {
  const monitor = await findOwnedMonitor(req, res);
  const { name, url, intervalMinutes, expectedStatus, isActive } = req.body;

  if (name !== undefined) monitor.name = name;
  if (url !== undefined) monitor.url = url;
  if (intervalMinutes !== undefined) monitor.intervalMinutes = intervalMinutes;
  if (expectedStatus !== undefined) monitor.expectedStatus = expectedStatus;
  if (isActive !== undefined) monitor.isActive = isActive;

  const updated = await monitor.save();
  res.json(updated);
});

// DELETE /api/monitors/:id
const deleteMonitor = asyncHandler(async (req, res) => {
  const monitor = await findOwnedMonitor(req, res);
  await monitor.deleteOne();
  res.json({ message: 'Monitor deleted' });
});

module.exports = { getMonitors, createMonitor, getMonitor, updateMonitor, deleteMonitor };