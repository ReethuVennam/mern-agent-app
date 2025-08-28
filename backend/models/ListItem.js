// models/ListItem.js
const mongoose = require('mongoose');

const ListItemSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    phone: { type: Number, required: true },
    notes: { type: String },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Agent' } // Link to an Agent
});

module.exports = mongoose.model('ListItem', ListItemSchema);