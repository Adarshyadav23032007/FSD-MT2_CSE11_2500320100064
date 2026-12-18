
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phoneNo: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    idProofType: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Customer", customerSchema);
