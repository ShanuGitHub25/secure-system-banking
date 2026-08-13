const User = require("../models/User");
const Transaction = require("../models/Transaction");

// =====================================
// Get All Users (Admin)
// =====================================
const getAllUsers = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const keyword = req.query.search
      ? {
          $or: [
            {
              name: {
                $regex: req.query.search,
                $options: "i",
              },
            },
            {
              email: {
                $regex: req.query.search,
                $options: "i",
              },
            },
            {
              accountNumber: {
                $regex: req.query.search,
                $options: "i",
              },
            },
          ],
        }
      : {};

    const totalUsers = await User.countDocuments(keyword);

    const users = await User.find(keyword)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get User By ID (Admin)
// =====================================
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Freeze User (Admin)
// =====================================
const freezeUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (req.user._id.equals(user._id)) {
      return res.status(400).json({
        success: false,
        message: "You cannot freeze your own account.",
      });
    }

    if (user.role === "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin account cannot be frozen.",
      });
    }

    if (user.isFrozen) {
      return res.status(400).json({
        success: false,
        message: "User account is already frozen.",
      });
    }

    user.isFrozen = true;

    await user.save();

    res.status(200).json({
      success: true,
      message: "User account frozen successfully.",
      user: user.toSafeObject(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Unfreeze User (Admin)
// =====================================
const unfreezeUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!user.isFrozen) {
      return res.status(400).json({
        success: false,
        message: "User account is already active.",
      });
    }

    user.isFrozen = false;

    await user.save();

    res.status(200).json({
      success: true,
      message: "User account unfrozen successfully.",
      user: user.toSafeObject(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get All Transactions (Admin)
// =====================================
const getAllTransactions = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const filter = {};

    if (req.query.type) {
      filter.transactionType = req.query.type;
    }

    if (req.query.status) {
      filter.status = req.query.status;
    }

    const totalTransactions =
      await Transaction.countDocuments(filter);

    const transactions = await Transaction.find(filter)
      .populate("sender", "name email accountNumber")
      .populate("receiver", "name email accountNumber")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalTransactions / limit),
      totalTransactions,
      transactions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  freezeUser,
  unfreezeUser,
  getAllTransactions,
};