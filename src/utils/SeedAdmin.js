import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

// Models
import User from '../models/User.js';
import Project from '../models/Project.js';
import { CheckIn } from '../models/CheckIn.js';
import Feedback from '../models/Feedback.js';
import Risk from '../models/Risk.js';

dotenv.config();

// Connect to DB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err);
    process.exit(1);
  }
};

const seedData = async () => {
  await connectDB();

  try {
    // --------- USERS ---------
    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    if (!existingAdmin) {
      const hashedAdmin = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Admin',
        email: 'admin@example.com',
        password: hashedAdmin,
        role: 'admin',
      });
      console.log('✅ Admin created: admin@example.com / admin123');
    } else {
      console.log('⚠️ Admin already exists');
    }

    const employeesData = [
      { name: 'Alice', email: 'alice@example.com', password: 'employee123' },
      { name: 'Bob', email: 'bob@example.com', password: 'employee123' },
    ];

    for (const emp of employeesData) {
      const exists = await User.findOne({ email: emp.email });
      if (!exists) {
        const hashed = await bcrypt.hash(emp.password, 10);
        await User.create({ ...emp, password: hashed, role: 'employee' });
        console.log(`✅ Employee created: ${emp.email} / ${emp.password}`);
      }
    }

    const clientsData = [
      { name: 'Client 1', email: 'client1@example.com', password: 'client123' },
      { name: 'Client 2', email: 'client2@example.com', password: 'client123' },
    ];

    for (const cl of clientsData) {
      const exists = await User.findOne({ email: cl.email });
      if (!exists) {
        const hashed = await bcrypt.hash(cl.password, 10);
        await User.create({ ...cl, password: hashed, role: 'client' });
        console.log(`✅ Client created: ${cl.email} / ${cl.password}`);
      }
    }

    // --------- PROJECTS ---------
    const existingProjects = await Project.find();
    if (existingProjects.length === 0) {
      const alice = await User.findOne({ email: 'alice@example.com' });
      const bob = await User.findOne({ email: 'bob@example.com' });
      const client1 = await User.findOne({ email: 'client1@example.com' });

      const project1 = await Project.create({
        name: 'Project Alpha',
        description: 'First demo project',
        client: client1._id,
        employees: [alice._id, bob._id],
        startDate: new Date('2025-12-01'),
        endDate: new Date('2026-01-15'),
        status: 'On Track',
      });

      console.log('✅ Project created: Project Alpha');

      // --------- CHECKINS ---------
      await CheckIn.create([
        { project: project1._id, employee: alice._id, progress: 20, confidence: 4, blockers: '', notes: 'Started work' },
        { project: project1._id, employee: bob._id, progress: 15, confidence: 3, blockers: 'Waiting for requirements', notes: '' },
      ]);
      console.log('✅ Sample check-ins created');

      // --------- FEEDBACKS ---------
      await Feedback.create([
        { project: project1._id, client: client1._id, satisfaction: 4, communication: 5, comments: 'Good progress', flagged: false },
      ]);
      console.log('✅ Sample feedback created');

      // --------- RISKS ---------
      await Risk.create([
        { project: project1._id, title: 'Requirement Delay', severity: 'Medium', mitigation: 'Follow up weekly', status: 'Open' },
      ]);
      console.log('✅ Sample risk created');
    } else {
      console.log('⚠️ Projects already exist');
    }

    console.log('🎉 Seeding finished');
    process.exit();
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

seedData();
