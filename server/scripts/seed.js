import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Lead from '../models/Lead.js';
import Account from '../models/Account.js';
import Contact from '../models/Contact.js';
import Deal from '../models/Deal.js';
import Activity from '../models/Activity.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const seedData = async () => {
  try {
    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Lead.deleteMany({});
    await Account.deleteMany({});
    await Contact.deleteMany({});
    await Deal.deleteMany({});
    await Activity.deleteMany({});

    // Create users
    console.log('Creating users...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@crm.com',
      password: 'password123',
      role: 'admin',
    });

    const user1 = await User.create({
      name: 'John Doe',
      email: 'john@crm.com',
      password: 'password123',
      role: 'user',
    });

    const user2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@crm.com',
      password: 'password123',
      role: 'user',
    });

    // Create accounts
    console.log('Creating accounts...');
    const account1 = await Account.create({
      name: 'Acme Corporation',
      phone: '+1-555-0101',
      website: 'https://acme.com',
      industry: 'Technology',
      employees: '500-1000',
      address: {
        street: '123 Tech Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105',
        country: 'USA',
      },
      description: 'Leading technology company',
      assignedTo: user1._id,
      createdBy: admin._id,
    });

    const account2 = await Account.create({
      name: 'Global Industries',
      phone: '+1-555-0202',
      website: 'https://global.com',
      industry: 'Manufacturing',
      employees: '1000+',
      address: {
        street: '456 Industry Blvd',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
      },
      description: 'International manufacturing company',
      assignedTo: user2._id,
      createdBy: admin._id,
    });

    // Create contacts
    console.log('Creating contacts...');
    const contact1 = await Contact.create({
      firstName: 'Alice',
      lastName: 'Johnson',
      email: 'alice@acme.com',
      phone: '+1-555-1001',
      mobile: '+1-555-1002',
      jobTitle: 'CEO',
      account: account1._id,
      address: {
        street: '123 Tech Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105',
        country: 'USA',
      },
      assignedTo: user1._id,
      createdBy: admin._id,
    });

    const contact2 = await Contact.create({
      firstName: 'Bob',
      lastName: 'Williams',
      email: 'bob@global.com',
      phone: '+1-555-2001',
      mobile: '+1-555-2002',
      jobTitle: 'CTO',
      account: account2._id,
      address: {
        street: '456 Industry Blvd',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
      },
      assignedTo: user2._id,
      createdBy: admin._id,
    });

    // Create leads
    console.log('Creating leads...');
    const lead1 = await Lead.create({
      firstName: 'Charlie',
      lastName: 'Brown',
      email: 'charlie@example.com',
      phone: '+1-555-3001',
      company: 'Startup Inc',
      jobTitle: 'Founder',
      status: 'New',
      source: 'Website',
      assignedTo: user1._id,
      createdBy: admin._id,
      notes: 'Interested in enterprise solution',
    });

    const lead2 = await Lead.create({
      firstName: 'Diana',
      lastName: 'Prince',
      email: 'diana@example.com',
      phone: '+1-555-4001',
      company: 'Tech Solutions',
      jobTitle: 'VP Sales',
      status: 'Contacted',
      source: 'Referral',
      assignedTo: user2._id,
      createdBy: admin._id,
      notes: 'Follow up next week',
    });

    const lead3 = await Lead.create({
      firstName: 'Edward',
      lastName: 'Norton',
      email: 'edward@example.com',
      phone: '+1-555-5001',
      company: 'Digital Agency',
      jobTitle: 'Marketing Director',
      status: 'Qualified',
      source: 'Trade Show',
      assignedTo: user1._id,
      createdBy: admin._id,
      notes: 'Ready for proposal',
    });

    // Create deals
    console.log('Creating deals...');
    const deal1 = await Deal.create({
      name: 'Acme Enterprise Package',
      amount: 50000,
      stage: 'Proposal',
      closeDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      probability: 75,
      account: account1._id,
      contact: contact1._id,
      description: 'Enterprise software package for Acme Corporation',
      assignedTo: user1._id,
      createdBy: admin._id,
    });

    const deal2 = await Deal.create({
      name: 'Global Manufacturing Solution',
      amount: 100000,
      stage: 'Negotiation',
      closeDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
      probability: 60,
      account: account2._id,
      contact: contact2._id,
      description: 'Custom manufacturing solution',
      assignedTo: user2._id,
      createdBy: admin._id,
    });

    const deal3 = await Deal.create({
      name: 'Startup Inc Starter Package',
      amount: 10000,
      stage: 'Qualification',
      closeDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
      probability: 40,
      account: null,
      contact: null,
      description: 'Starter package for startup',
      assignedTo: user1._id,
      createdBy: admin._id,
    });

    const deal4 = await Deal.create({
      name: 'Tech Solutions Premium',
      amount: 75000,
      stage: 'Closed Won',
      closeDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      probability: 100,
      account: null,
      contact: null,
      description: 'Premium package - closed successfully',
      assignedTo: user2._id,
      createdBy: admin._id,
    });

    // Create activities
    console.log('Creating activities...');
    await Activity.create({
      type: 'Call',
      subject: 'Initial discovery call',
      description: 'Discussed requirements and timeline',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      duration: 30,
      contact: contact1._id,
      assignedTo: user1._id,
      createdBy: admin._id,
    });

    await Activity.create({
      type: 'Meeting',
      subject: 'Product demonstration',
      description: 'Showed product features and capabilities',
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      duration: 60,
      deal: deal1._id,
      contact: contact1._id,
      assignedTo: user1._id,
      createdBy: admin._id,
    });

    await Activity.create({
      type: 'Email',
      subject: 'Proposal sent',
      description: 'Sent detailed proposal document',
      date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      duration: 0,
      deal: deal2._id,
      contact: contact2._id,
      assignedTo: user2._id,
      createdBy: admin._id,
    });

    await Activity.create({
      type: 'Call',
      subject: 'Follow-up call',
      description: 'Discussed pricing and contract terms',
      date: new Date(),
      duration: 45,
      deal: deal2._id,
      contact: contact2._id,
      assignedTo: user2._id,
      createdBy: admin._id,
    });

    await Activity.create({
      type: 'Meeting',
      subject: 'Contract review',
      description: 'Reviewed contract terms and conditions',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      duration: 90,
      deal: deal4._id,
      contact: null,
      assignedTo: user2._id,
      createdBy: admin._id,
    });

    console.log('✅ Seed data created successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Users: 3 (1 admin, 2 users)`);
    console.log(`   Accounts: 2`);
    console.log(`   Contacts: 2`);
    console.log(`   Leads: 3`);
    console.log(`   Deals: 4`);
    console.log(`   Activities: 5`);
    console.log('\n🔑 Login Credentials:');
    console.log('   Admin: admin@crm.com / password123');
    console.log('   User 1: john@crm.com / password123');
    console.log('   User 2: jane@crm.com / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

// Run seed
seedData();


