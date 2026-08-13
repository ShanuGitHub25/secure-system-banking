const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  deposit,
  withdraw,
  transfer,
  getHistory,
} = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../utils/validate');

/**
 * @swagger
 * tags:
 *   name: Transactions
 *   description: Deposit, withdraw, transfer, and view transaction history
 */

/**
 * @swagger
 * /api/transactions/deposit:
 *   post:
 *     summary: Deposit money into the authenticated user's account
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount]
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 500
 *     responses:
 *       201:
 *         description: Deposit successful
 *       400:
 *         description: Invalid amount
 *       403:
 *         description: Account frozen
 */
router.post(
  '/deposit',
  protect,
  [body('amount').isFloat({ gt: 0 }).withMessage('Deposit amount must be a positive number.')],
  validate,
  deposit
);

/**
 * @swagger
 * /api/transactions/withdraw:
 *   post:
 *     summary: Withdraw money from the authenticated user's account
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [amount]
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 100
 *     responses:
 *       201:
 *         description: Withdrawal successful
 *       400:
 *         description: Invalid amount or insufficient balance
 *       403:
 *         description: Account frozen
 */
router.post(
  '/withdraw',
  protect,
  [body('amount').isFloat({ gt: 0 }).withMessage('Withdraw amount must be a positive number.')],
  validate,
  withdraw
);

/**
 * @swagger
 * /api/transactions/transfer:
 *   post:
 *     summary: Transfer money to another user
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [receiverEmail, amount]
 *             properties:
 *               receiverEmail:
 *                 type: string
 *                 example: jane@example.com
 *               amount:
 *                 type: number
 *                 example: 250
 *     responses:
 *       201:
 *         description: Transfer successful
 *       400:
 *         description: Invalid amount or insufficient balance
 *       403:
 *         description: Sender or receiver account frozen
 *       404:
 *         description: Receiver not found
 */
router.post(
  '/transfer',
  protect,
  [
    body("accountNumber")
  .notEmpty()
  .withMessage("Receiver account number is required.")
  .isLength({ min: 12, max: 12 })
  .withMessage("Account number must be 12 digits."),
    body('amount').isFloat({ gt: 0 }).withMessage('Transfer amount must be a positive number.'),
  ],
  validate,
  transfer
);

/**
 * @swagger
 * /api/transactions/history:
 *   get:
 *     summary: Get the authenticated user's transaction history
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of the user's transactions
 *       401:
 *         description: Not authorized
 */
router.get('/history', protect, getHistory);

module.exports = router;