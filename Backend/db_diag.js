const mongoose = require('mongoose');

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/banking';

(async () => {
  try {
    await mongoose.connect(uri, { connectTimeoutMS: 5000 });
    const admin = mongoose.connection.db.admin();
    let res;
    try {
      res = await admin.command({ hello: 1 });
    } catch (e) {
      try { res = await admin.command({ ismaster: 1 }); } catch (err) { throw err; }
    }
    console.log('DB_DIAG_RESULT', JSON.stringify(res, null, 2));
    await mongoose.disconnect();
  } catch (err) {
    console.error('DB_DIAG_ERROR', err.message || err);
    process.exit(1);
  }
  process.exit(0);
})();