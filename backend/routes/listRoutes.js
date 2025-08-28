// backend/routes/listRoutes.js

const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');
const Agent = require('../models/Agent');
const ListItem = require('../models/ListItem');

const router = express.Router();

// --- Multer Configuration for File Uploads ---

// Define a filter to allow only specific file types
const fileFilter = (req, file, cb) => {
    const allowedTypes = /csv|xlsx|xls|axls/; // Note: 'axls' is not a standard type, but included as requested
    const mimetype = allowedTypes.test(file.mimetype);
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
        return cb(null, true);
    }
    cb('Error: File upload only supports the following filetypes - ' + allowedTypes);
};

// Setup multer storage
const upload = multer({ 
    dest: 'uploads/',
    fileFilter: fileFilter 
});


// --- API Endpoints ---

/**
 * @route   POST /api/lists/upload
 * @desc    Upload a file, parse it, distribute items to agents, and save to DB
 */
router.post('/upload', upload.single('file'), async (req, res) => {
    // 1. Basic Validation
    if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded.' });
    }

    try {
        // 2. Ensure at least 5 agents exist for distribution
        const agents = await Agent.find().limit(5);
        if (agents.length < 5) {
            fs.unlinkSync(req.file.path); // Clean up uploaded file
            return res.status(400).json({ message: 'Error: At least 5 agents are required for distribution.' });
        }

        const filePath = req.file.path;
        let results = [];

        // 3. Parse the file based on its type
        if (req.file.mimetype === 'text/csv') {
            // --- CSV Parsing ---
            const stream = fs.createReadStream(filePath).pipe(csv());
            for await (const data of stream) {
                results.push(data);
            }
        } else {
            // --- XLSX/XLS Parsing ---
            const workbook = xlsx.readFile(filePath);
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            results = xlsx.utils.sheet_to_json(worksheet);
        }

        // Validate CSV/XLSX format (check for required headers)
        if (results.length > 0) {
            const firstRow = results[0];
            if (!firstRow.FirstName || !firstRow.Phone) {
                 fs.unlinkSync(req.file.path);
                 return res.status(400).json({ message: 'Invalid file format. "FirstName" and "Phone" columns are required.' });
            }
        }

        // 4. Distribution Logic
        await ListItem.deleteMany({}); // Clear any previous lists

        const totalItems = results.length;
        if (totalItems === 0) {
            fs.unlinkSync(req.file.path);
            return res.status(400).json({ message: 'The uploaded file is empty.' });
        }

        const itemsToSave = [];
        for (let i = 0; i < totalItems; i++) {
            const item = results[i];
            const agentIndex = i % 5; // Sequentially assign to one of the 5 agents
            const assignedAgent = agents[agentIndex];

            itemsToSave.push({
                firstName: item.FirstName,
                phone: item.Phone,
                notes: item.Notes || '', // Handle optional Notes field
                assignedTo: assignedAgent._id,
            });
        }
        
        // 5. Save all items to the database in one operation
        await ListItem.insertMany(itemsToSave);
        
        fs.unlinkSync(filePath); // Clean up the uploaded file from the server
        res.status(200).json({ message: 'List uploaded and distributed successfully.' });

    } catch (error) {
        if (req.file) fs.unlinkSync(req.file.path); // Cleanup on error
        console.error('Upload Error:', error);
        res.status(500).json({ message: 'Server error during file processing.', error: error.message });
    }
});


/**
 * @route   GET /api/lists/distributed
 * @desc    Fetch all distributed list items, populated with agent details
 */
router.get('/distributed', async (req, res) => {
    try {
        const lists = await ListItem.find().populate('assignedTo', 'name email'); // Populate agent info
        res.json(lists);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching lists', error });
    }
});

module.exports = router;