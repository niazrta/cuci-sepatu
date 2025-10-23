const { createClient } = require("@supabase/supabase-js");
const { faker } = require("@faker-js/faker");
require("dotenv").config();

const supabase = createClient(
  process.env.SUPABASE_URL,
//   process.env.SUPABASE_KEY
);

const seedDatabase = async () => {
  for (let i = 0; i < 10; i++) {
    const name = faker.commerce.productName();
    const status = faker.random.arrayElement([
      "Sedang Dicuci",
      "Selesai",
      "Menunggu",
    ]);

    const { data, error } = await supabase
      .from("items")
      .insert([{ name, status }]);

    if (error) {
      console.error("Error inserting data:", error.message);
    } else {
      console.log(`Item added: ${name}`);
    }
  }
};

seedDatabase()
  .then(() => {
    console.log("Seeding complete!");
  })
  .catch((error) => {
    console.error("Error seeding database:", error);
  });
