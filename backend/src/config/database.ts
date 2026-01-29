import mongoose from 'mongoose';

import { config } from './env';

mongoose.set('strictQuery', true);

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(config.mongodbUri);
    console.info('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection failed', error);
    throw error;
  }
};
