const express = require('express');
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  freezeUser,
  unfreezeUser,
  getAllTransactions,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management (Admin only)
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all users
 *       403:
 *         description: Forbidden - admin role required
 */
router.get('/', protect, authorize('admin'), getAllUsers);

/**
 * @swagger
 * /api/users/transactions/all:
 *   get:
 *     summary: Get all transactions across the system
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all transactions
 *       403:
 *         description: Forbidden - admin role required
 */
router.get('/transactions/all', protect, authorize('admin'), getAllTransactions);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get a single user's details
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User details
 *       404:
 *         description: User not found
 */
router.get('/:id', protect, authorize('admin'), getUserById);

/**
 * @swagger
 * /api/users/freeze/{id}:
 *   put:
 *     summary: Freeze a user's account
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User account frozen
 *       404:
 *         description: User not found
 */
router.put('/freeze/:id', protect, authorize('admin'), freezeUser);

/**
 * @swagger
 * /api/users/unfreeze/{id}:
 *   put:
 *     summary: Unfreeze a user's account
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User account unfrozen
 *       404:
 *         description: User not found
 */
router.put('/unfreeze/:id', protect, authorize('admin'), unfreezeUser);

module.exports = router;