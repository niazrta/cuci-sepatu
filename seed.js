import sql from "./db.js";
import { faker } from "@faker-js/faker";

const seedDatabase = async () => {
  for (let i = 0; i < 10; i++) {
    const name = faker.commerce.productName();
    const status = faker.helpers.arrayElement([
      "Sedang Dicuci",
      "Selesai",
      "Menunggu",
    ]);

    const result = await sql`
      INSERT INTO items (name, status) 
      VALUES (${name}, ${status})
      RETURNING *;
    `;
    console.log(`Item added: ${name}`);
  }
};

seedDatabase()
  .then(() => {
    console.log("Seeding complete!");
  })
  .catch((error) => {
    console.error("Error seeding database:", error);
  });
