const mongoose = require('mongoose');

// qualification schema
const QualificationSchema = new mongoose.Schema({
  qualification: {
    type: String
  },
  boardUniversity: {
    type: String
  },
  passingYear: {
    type: Number
  },
  marks: {
    type: String
  }
});

// application schema
const ApplicationSchema = new mongoose.Schema({
  country: {
    type: String
  },
  university: {
    type: String
  },
  courseName: {
    type: String
  },
  campus: {
    type: String
  }
});

// main student schema
const StudentSchema = new mongoose.Schema({
  firstName: {
    type: String
  },
  lastName: {
    type: String
  },
  dateOfBirth: {
    type: Date
  },
  gender: {
    type: String
  },
  email: {
    type: String
  },
  mobileNo: {
    type: String
  },
  country: {
    type: String
  },
  state: {
    type: String
  },
  city: {
    type: String
  },
  pincode: {
    type: String
  },
  address: {
    type: String
  },
  qualifications: [QualificationSchema],
  applications: [ApplicationSchema]
});

module.exports = mongoose.model('Student', StudentSchema);
