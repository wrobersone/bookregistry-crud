const mongoose = require("mongoose");
const dbUri =
  "mongodb+srv://admin:1234@bookregister.cw4q0xg.mongodb.net/book_register_db?appName=BookRegister";

module.exports = () => mongoose.connect(dbUri);
