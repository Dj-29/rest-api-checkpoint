// models/User.js

/*
  Import mongoose to define a Schema.
  Every User in our database will follow this structure.
*/
const mongoose = require("mongoose");

/*
  Define the User Schema:
  - name: String (required)
  - email: String (required, unique)
  - age: Number
*/
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true }, // user's full name
  email: { type: String, required: true, unique: true }, // must be unique
  age: Number,
});

// Export the model so we can use it in server.js
module.exports = mongoose.model("User", UserSchema);
