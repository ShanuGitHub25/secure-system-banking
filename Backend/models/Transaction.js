const mongoose = require('mongoose');

/**
 * Transaction Schema
 * Records every deposit, withdrawal, and transfer made in the system.
 * For deposits, only `receiver` is set.
 * For withdrawals, only `sender` is set.
 * For transfers, both `sender` and `receiver` are set.
 */
const transactionSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    amount: {
      type: Number,
      required: [true, 'Transaction amount is required'],
      min: [0.01, 'Transaction amount must be greater than zero'],
    },
    transactionType: {
      type: String,
      enum: ['deposit', 'withdraw', 'transfer'],
      required: [true, 'Transaction type is required'],
    },
    status: {
      type: String,
      enum: ['success', 'failed', 'pending'],
      default: 'success',
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

transactionSchema.index({ sender: 1, createdAt: -1 });
transactionSchema.index({ receiver: 1, createdAt: -1 });

module.exports = mongoose.model('Transaction', transactionSchema);