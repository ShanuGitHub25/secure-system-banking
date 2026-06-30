const User = require("../models/User");
const Transaction = require("../models/Transaction");

// ==========================
// Deposit
// ==========================
const deposit = async (req, res) => {
  try {
    const { amount } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isFrozen) {
      return res.status(403).json({
        success: false,
        message: "Account is frozen",
      });
    }

    user.balance += Number(amount);
    await user.save();

    const transaction = await Transaction.create({
      receiver: user._id,
      amount,
      transactionType: "deposit",
      status: "success",
    });

    res.status(201).json({
      success: true,
      message: "Deposit successful",
      balance: user.balance,
      transaction,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ==========================
// Withdraw
// ==========================
const withdraw = async (req, res) => {
  try {
    const { amount } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isFrozen) {
      return res.status(403).json({
        success: false,
        message: "Account is frozen",
      });
    }

    if (user.balance < amount) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance",
      });
    }

    user.balance -= Number(amount);
    await user.save();

    const transaction = await Transaction.create({
      sender: user._id,
      amount,
      transactionType: "withdraw",
      status: "success",
    });

    res.status(201).json({
      success: true,
      message: "Withdrawal successful",
      balance: user.balance,
      transaction,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ==========================
// Transfer
// ==========================
const transfer = async (req, res) => {
  try {
    const { receiverEmail, amount } = req.body;

    const sender = await User.findById(req.user._id);

    if (!sender) {
      return res.status(404).json({
        success: false,
        message: "Sender not found",
      });
    }

    if (sender.isFrozen) {
      return res.status(403).json({
        success: false,
        message: "Sender account is frozen",
      });
    }

    const receiver = await User.findOne({
      email: receiverEmail.toLowerCase(),
    });

    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: "Receiver not found",
      });
    }

    if (receiver.isFrozen) {
      return res.status(403).json({
        success: false,
        message: "Receiver account is frozen",
      });
    }

    if (sender._id.equals(receiver._id)) {
      return res.status(400).json({
        success: false,
        message: "Cannot transfer money to yourself",
      });
    }

    if (sender.balance < amount) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance",
      });
    }

    sender.balance -= Number(amount);
    receiver.balance += Number(amount);

    await sender.save();
    await receiver.save();

    const transaction = await Transaction.create({
      sender: sender._id,
      receiver: receiver._id,
      amount,
      transactionType: "transfer",
      status: "success",
    });

    res.status(201).json({
      success: true,
      message: "Transfer successful",
      senderBalance: sender.balance,
      transaction,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ==========================
// Transaction History
// ==========================
const getHistory = async (req, res) => {
  try {

    const history = await Transaction.find({
      $or: [
        { sender: req.user._id },
        { receiver: req.user._id },
      ],
    })
      .populate("sender", "name email")
      .populate("receiver", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: history.length,
      transactions: history,
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  deposit,
  withdraw,
  transfer,
  getHistory,
};