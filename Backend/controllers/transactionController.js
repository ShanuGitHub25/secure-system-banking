const mongoose = require("mongoose");
const User = require("../models/User");
const Transaction = require("../models/Transaction");

/**
 * ===========================================
 * Deposit Money
 * ===========================================
 */
const deposit = async (req, res) => {
  let session;
  
  try {
    const amount = Number(req.body.amount);

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid deposit amount.",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (user.isFrozen) {
      return res.status(403).json({
        success: false,
        message: "Your account is frozen.",
      });
    }

    // Try to use transactions if available (requires MongoDB replica set)
    try {
      session = await mongoose.startSession();
      session.startTransaction();
    } catch (sessionError) {
      // Fallback to non-transactional operation for development
      session = null;
    }

    // Update user balance
    user.balance += amount;
    await user.save(session ? { session } : {});

    // Create transaction record
    const transactionData = {
      receiver: user._id,
      receiverAccount: user.accountNumber,
      amount,
      transactionType: "deposit",
      status: "success",
      description: req.body.description || "Cash Deposit",
      ipAddress: req.ip,
      device: req.headers["user-agent"],
    };

    let transaction;
    if (session) {
      transaction = await Transaction.create([transactionData], { session });
      await session.commitTransaction();
      session.endSession();
      transaction = transaction[0];
    } else {
      transaction = await Transaction.create(transactionData);
    }

    return res.status(201).json({
      success: true,
      message: "Deposit successful.",
      balance: user.balance,
      transaction,
    });

  } catch (error) {
    if (session) {
      try {
        await session.abortTransaction();
        session.endSession();
      } catch (sessionError) {
        // Session already closed or invalid
      }
    }

    console.error("Deposit Error:", error.message);

    return res.status(500).json({
      success: false,
      message: `Deposit failed: ${error.message}`,
    });
  }
};

/**
 * ===========================================
 * Withdraw Money
 * ===========================================
 */
const withdraw = async (req, res) => {
  let session;

  try {
    const amount = Number(req.body.amount);

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid withdrawal amount.",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (user.isFrozen) {
      return res.status(403).json({
        success: false,
        message: "Your account is frozen.",
      });
    }

    if (user.balance < amount) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance.",
      });
    }

    // Try to use transactions if available (requires MongoDB replica set)
    try {
      session = await mongoose.startSession();
      session.startTransaction();
    } catch (sessionError) {
      // Fallback to non-transactional operation for development
      session = null;
    }

    // Update user balance
    user.balance -= amount;
    await user.save(session ? { session } : {});

    // Create transaction record
    const transactionData = {
      sender: user._id,
      senderAccount: user.accountNumber,
      amount,
      transactionType: "withdraw",
      status: "success",
      description: req.body.description || "Cash Withdrawal",
      ipAddress: req.ip,
      device: req.headers["user-agent"],
    };

    let transaction;
    if (session) {
      transaction = await Transaction.create([transactionData], { session });
      await session.commitTransaction();
      session.endSession();
      transaction = transaction[0];
    } else {
      transaction = await Transaction.create(transactionData);
    }

    return res.status(201).json({
      success: true,
      message: "Withdrawal successful.",
      balance: user.balance,
      transaction,
    });

  } catch (error) {
    if (session) {
      try {
        await session.abortTransaction();
        session.endSession();
      } catch (sessionError) {
        // Session already closed or invalid
      }
    }

    console.error("Withdrawal Error:", error.message);

    return res.status(500).json({
      success: false,
      message: `Withdrawal failed: ${error.message}`,
    });
  }
};
/**
 * ===========================================
 * Transfer Money
 * ===========================================
 */
const transfer = async (req, res) => {
  let session;

  try {
    const amount = Number(req.body.amount);
    const { accountNumber, description } = req.body;

    // Validate input
    if (!accountNumber || !amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Account number and valid amount are required.",
      });
    }

    // Sender
    const sender = await User.findById(req.user._id);

    if (!sender) {
      return res.status(404).json({
        success: false,
        message: "Sender account not found.",
      });
    }

    if (sender.isFrozen) {
      return res.status(403).json({
        success: false,
        message: "Your account has been frozen.",
      });
    }

    // Receiver
    const receiver = await User.findOne({ accountNumber });

    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: "Receiver account not found.",
      });
    }

    if (receiver.isFrozen) {
      return res.status(403).json({
        success: false,
        message: "Receiver account is frozen.",
      });
    }

    // Prevent self-transfer
    if (sender._id.equals(receiver._id)) {
      return res.status(400).json({
        success: false,
        message: "You cannot transfer money to your own account.",
      });
    }

    // Check balance
    if (sender.balance < amount) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance.",
      });
    }

    // Check daily transfer limit
    if (amount > sender.dailyTransferLimit) {
      return res.status(400).json({
        success: false,
        message: `Maximum transfer limit is ₹${sender.dailyTransferLimit}.`,
      });
    }

    // Try to use transactions if available (requires MongoDB replica set)
    try {
      session = await mongoose.startSession();
      session.startTransaction();
    } catch (sessionError) {
      // Fallback to non-transactional operation for development
      session = null;
    }

    // Transfer money
    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save(session ? { session } : {});
    await receiver.save(session ? { session } : {});

    // Create transaction
    const transactionData = {
      sender: sender._id,
      receiver: receiver._id,
      senderAccount: sender.accountNumber,
      receiverAccount: receiver.accountNumber,
      amount,
      transactionType: "transfer",
      status: "success",
      description: description || `Transfer to ${receiver.name}`,
      ipAddress: req.ip,
      device: req.headers["user-agent"],
    };

    let transaction;
    if (session) {
      transaction = await Transaction.create([transactionData], { session });
      await session.commitTransaction();
      session.endSession();
      transaction = transaction[0];
    } else {
      transaction = await Transaction.create(transactionData);
    }

    return res.status(201).json({
      success: true,
      message: "Money transferred successfully.",
      senderBalance: sender.balance,
      receiver: {
        name: receiver.name,
        accountNumber: receiver.accountNumber,
      },
      transaction,
    });

  } catch (error) {
    if (session) {
      try {
        await session.abortTransaction();
        session.endSession();
      } catch (sessionError) {
        // Session already closed or invalid
      }
    }

    console.error("Transfer Error:", error.message);

    return res.status(500).json({
      success: false,
      message: `Transfer failed: ${error.message}`,
    });
  }
};
// ==========================================
// Transaction History
// ==========================================
const getHistory = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const history = await Transaction.find({
      $or: [
        { sender: req.user._id },
        { receiver: req.user._id },
      ],
    })
      .populate("sender", "name email accountNumber")
      .populate("receiver", "name email accountNumber")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Transaction.countDocuments({
      $or: [
        { sender: req.user._id },
        { receiver: req.user._id },
      ],
    });

    return res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalTransactions: total,
      transactions: history,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch transaction history.",
    });
  }
};

module.exports = {
  deposit,
  withdraw,
  transfer,
  getHistory,
};