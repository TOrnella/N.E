const mongoose = require("mongoose");
const SparePart = require("./models/sparepart");
const User = require("./models/user");
const bcrypt = require("bcrypt");
const StockIn = require("./models/stockIn");
const StockOut = require("./models/stockOut");

const seedData = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/SIMS");

    await SparePart.deleteMany();
    await User.deleteMany();

    const users = await User.create([
    {
    name: "Admin User",
    email: "admin@med.com",
    password: await bcrypt.hash("123456", 10),
    role: "admin",
  },
  {
    name: "Staff User",
    email: "staff@med.com",
    password: await bcrypt.hash("123456", 10),
    role: "staff",
  },
]);

    const spareParts = await SparePart.create([
      {
        name: "Brake Pad",
        category: "Brake System",
        brand: "Toyota",
        price: 50000,
        quantity: 20,
        description: "Front brake pad",
      },
      {
        name: "Oil Filter",
        category: "Engine",
        brand: "Bosch",
        price: 15000,
        quantity: 50,
        description: "Engine oil filter",
      },
    ]);

    console.log("Users:", users);
console.log("SpareParts:", spareParts);

if (!users || !spareParts) {
  throw new Error("Users or SpareParts not created properly");
}
   const stockIns = await StockIn.create([
  {
    sparePartId: spareParts[0]._id,
    quantity: 10,
    supplier: "Toyota Rwanda",
    note: "Brake pads restock",
    receivedBy: users[0]._id,
  },
  {
    sparePartId: spareParts[1]._id,
    quantity: 20,
    supplier: "Bosch East Africa",
    note: "Oil filters delivery",
    receivedBy: users[0]._id,
  },
//   {
//     sparePartId: spareParts[2]._id,
//     quantity: 50,
//     supplier: "NGK Distributors",
//     note: "Spark plugs stock refill",
//     receivedBy: users[1]._id,
//         },

    ]);

  const stockOuts = await StockOut.create([
  {
    sparePartId: spareParts[0]._id,
    quantity: 3,
    issuedTo: "Garage Kigali",
    reason: "Customer repair",
    issuedBy: users[1]._id,
  },
  {
    sparePartId: spareParts[1]._id,
    quantity: 5,
    issuedTo: "Auto Center",
    reason: "Engine service",
    issuedBy: users[0]._id,
  },
//   {
//     sparePartId: spareParts[2]._id,
//     quantity: 10,
//     issuedTo: "Rwanda Motors Workshop",
//     reason: "Routine servicing",
//     issuedBy: users[1]._id,
//   },
]);

    console.log("Database seeded successfully");
   console.log({
  users: users.length,
  spareParts: spareParts.length,
  stockIns: stockIns.length,
  stockOuts: stockOuts.length,
});

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();