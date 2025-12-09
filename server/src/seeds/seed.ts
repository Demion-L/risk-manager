import "dotenv/config";
import { connectDB } from "../db";
import { Category } from "../models/Category";
import { Risk } from "../models/Risk";
import { faker } from "@faker-js/faker";
import { Types } from "mongoose";

async function seed() {
  const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/risk-manager";

  console.log("Connecting to Mongo...");
  await connectDB(MONGO_URI);

  console.log("Clearing old documents...");
  await Category.deleteMany({});
  await Risk.deleteMany({});

  console.log("🌱 Creating categories...");
  const categories = [];
  for (let i = 0; i < 20; i++) {
    const category = await Category.create({
      name: faker.commerce.department(),
      description: faker.lorem.sentence(),
      createdBy: faker.internet.username(),
    });

    categories.push(category);
  }

  console.log("Creating risks...");
  const statuses = ["Resolved", "Unresolved"];

  for (let i = 0; i < 1000; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];

    await Risk.create({
      name: faker.lorem.words(3),
      description: faker.lorem.sentence(),
      categoryId: new Types.ObjectId(category._id),
      status: statuses[Math.random() > 0.7 ? 0 : 1],
      createdBy: faker.internet.username(),
    });


    if (i % 100 === 0) {
      console.log(`  → created ${i} risks`);
    }
  }

  console.log("🎉 Seed complete");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
