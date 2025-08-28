// routes/agentRoutes.js
const express = require('express');
const Agent = require('../models/Agent');
const router = express.Router();

// Create Agent
router.post('/', async (req, res) => {
    const { name, email, mobile, password } = req.body;
    try {
        // Here you should hash the agent's password too, same as admin
        const newAgent = new Agent({ name, email, mobile, password }); // In a real app, hash password
        await newAgent.save();
        res.status(201).json(newAgent);
    } catch (error) {
        res.status(500).json({ message: 'Error creating agent', error });
    }
});

// Get all agents
router.get('/', async (req, res) => {
    try {
        const agents = await Agent.find();
        res.json(agents);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching agents', error });
    }
});

module.exports = router;