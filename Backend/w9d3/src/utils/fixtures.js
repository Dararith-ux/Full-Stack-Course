import { faker } from '@faker-js/faker';
import 'dotenv/config'
import mongoose from 'mongoose';
import connectDB from '../configs/database.js'

await connectDB();
import userModel from '../models/Users.js'
import postModel from '../models/Posts.js'

const NUMBER_OF_USERS = 100
const NUMBER_OF_POSTS = 500

const userIDs = []
for (let i = 0; i < NUMBER_OF_USERS; i++) {
    const user = new userModel({
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        userName: faker.internet.username(),
        dateOfBirth: faker.date.birthdate(),
        age: faker.number.int({ min: 18, max: 100 })
    })
    await user.save()
    userIDs.push(user._id)
    console.log(`User ${user.userName} with _id: ${user._id} generated!`);
}
for (let i = 0; i < NUMBER_OF_POSTS; i++) {
    const post = new postModel({
        content: faker.lorem.sentence(5),
        texts: faker.lorem.paragraph(2),
        author: new mongoose.Types.ObjectId(
            faker.helpers.arrayElement(userIDs)
        )
    })
    await post.save()
    console.log(`${post.length} created`);
}
