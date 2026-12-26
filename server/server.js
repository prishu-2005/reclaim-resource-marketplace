import 'dotenv/config';
import app from './app.js';
import connectDB from './config/db.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDB();

    // Start Express after successful connection
    app.listen(PORT, () => {
      console.log(`ReClaim server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Server startup failed.');
    process.exit(1);
  }
};

startServer();