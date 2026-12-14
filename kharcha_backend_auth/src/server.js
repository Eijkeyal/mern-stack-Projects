require('dotenv').config();
const mongoose = require('mongoose');
const { createApp } = require('./app');

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  const port = process.env.PORT || 3000;
  createApp().listen(port, () => console.log(`Kharcha API on :${port}`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
