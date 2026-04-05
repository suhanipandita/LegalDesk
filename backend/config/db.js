import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/legaldesk';
    const conn = await mongoose.connect(mongoURI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    console.log('Ensure MongoDB is running locally at mongodb://127.0.0.1:27017/legaldesk or provide a valid MONGO_URI.');
    // Don't exit process in development to allow server to keep running for UI testing
    // process.exit(1); 
  }
};

export default connectDB;
