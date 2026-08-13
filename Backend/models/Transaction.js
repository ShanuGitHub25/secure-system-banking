const mongoose = require("mongoose");

/**
 * Generate Transaction Reference Number
 * Example: TXN-20260707-839274
 */
const crypto = require("crypto");

const generateReference = () => {
    return `TXN-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
};

const transactionSchema = new mongoose.Schema(
  {
    referenceNumber: {
      type: String,
      unique: true,
      default: generateReference,
      index: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    senderAccount: {
      type: String,
      default: null,
    },

    receiverAccount: {
      type: String,
      default: null,
    },

    amount: {
      type: Number,
      required: true,
      min: [1, "Amount must be greater than zero"],
    },

    transactionType: {
      type: String,
      enum: ["deposit", "withdraw", "transfer"],
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "success", "failed", "reversed"],
      default: "pending",
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    ipAddress: {
      type: String,
      default: "",
    },

    device: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
transactionSchema.index({ sender: 1, createdAt: -1 });
transactionSchema.index({ receiver: 1, createdAt: -1 });
transactionSchema.index({ transactionType: 1 });
transactionSchema.index({ status: 1 });

module.exports = mongoose.model("Transaction", transactionSchema);