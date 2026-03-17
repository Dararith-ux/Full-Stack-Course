import { faker } from '@faker-js/faker';
import mongoose from 'mongoose';
import connectDB from '../configs/database.js';
import User from '../models/Users.js';

async function createUser() {
    const users = Array.from({ length: 100 }).map(() => ({
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        gender: faker.person.gender(),
        age: faker.number.int({ min: 18, max: 60 }),
        dateOfBirth: faker.date.birthdate(),
    }));

    // Save user to database
    await User.insertMany(users);
    console.log('Inserted users to database');
}

async function runSeed() {
    try {
        await connectDB();
        await createUser();
    } catch (error) {
        console.error('Failed to seed users:', error);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
    }
}

runSeed();
