const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  freezeUser,
  unfreezeUser,
  getAllTransactions,
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

/**
 * =====================================================
 * User Management (Admin Only)
 * =====================================================
 */

// Get all users
router.get(
  "/",
  protect,
  authorize("admin"),
  getAllUsers
);

// Get user by ID
router.get(
  "/:id",
  protect,
  authorize("admin"),
  getUserById
);

// Freeze account
router.put(
  "/freeze/:id",
  protect,
  authorize("admin"),
  freezeUser
);

// Unfreeze account
router.put(
  "/unfreeze/:id",
  protect,
  authorize("admin"),
  unfreezeUser
);

// Get all transactions
router.get(
  "/transactions/all",
  protect,
  authorize("admin"),
  getAllTransactions
);

module.exports = router;