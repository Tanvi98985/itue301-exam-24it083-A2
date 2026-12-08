require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing hubs and users for a clean seed
    await Hub.deleteMany({});
    await Customer.deleteMany({});

    // Create 3 hubs (one non-operational)
    const hubs = await Hub.insertMany([
      {
        name: 'Mumbai Central Hub',
        city: 'Mumbai',
        pincode: '400001',
        isOperational: true,
      },
      {
        name: 'Delhi North Hub',
        city: 'Delhi',
        pincode: '110001',
        isOperational: true,
      },
      {
        name: 'Chennai South Hub',
        city: 'Chennai',
        pincode: '600001',
        isOperational: false,
      },
    ]);

    // Create one agent user and one customer user with hashed passwords
    const hashedAgentPassword = await bcrypt.hash('agent123', 10);
    const hashedCustomerPassword = await bcrypt.hash('customer123', 10);

    await Customer.insertMany([
      {
        name: 'SwiftParcel Agent',
        email: 'agent@swiftparcel.com',
        password: hashedAgentPassword,
        phone: '9876543210',
        role: 'agent',
      },
      {
        name: 'Demo Customer',
        email: 'customer@swiftparcel.com',
        password: hashedCustomerPassword,
        phone: '9123456780',
        role: 'customer',
      },
    ]);

    console.log(`Seeded ${hubs.length} hubs, 1 agent, and 1 customer successfully.`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedData();
