// Express Case Study 7: File Upload and Static File Serving
// This case study demonstrates file handling, uploads, and static assets

const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const app = express();
const port = 3006;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
fs.mkdir(uploadsDir, { recursive: true }).catch(console.error);

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);
    },
    filename: (req, file, cb) => {
        // Generate unique filename with timestamp
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// File filter function
const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error(`File type ${file.mimetype} not allowed. Allowed types: ${allowedTypes.join(', ')}`), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
        files: 5 // Maximum 5 files per request
    }
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads directory
app.use('/uploads', express.static(uploadsDir));

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// In-memory file registry (in production, use database)
let uploadedFiles = [];

// Routes
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>File Upload Demo</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                .upload-form { margin: 20px 0; padding: 20px; border: 1px solid #ccc; }
                .file-list { margin: 20px 0; }
                .file-item { padding: 10px; border-bottom: 1px solid #eee; }
                .error { color: red; }
                .success { color: green; }
            </style>
        </head>
        <body>
            <h1>File Upload and Static File Demo</h1>

            <div class="upload-form">
                <h3>Upload Files</h3>
                <form action="/upload" method="post" enctype="multipart/form-data">
                    <input type="file" name="files" multiple required>
                    <input type="text" name="description" placeholder="File description" required>
                    <button type="submit">Upload</button>
                </form>
            </div>

            <div class="file-list">
                <h3>Uploaded Files</h3>
                <div id="files"></div>
            </div>

            <script>
                // Load files on page load
                fetch('/files')
                    .then(res => res.json())
                    .then(data => {
                        const filesDiv = document.getElementById('files');
                        if (data.files.length === 0) {
                            filesDiv.innerHTML = '<p>No files uploaded yet.</p>';
                        } else {
                            filesDiv.innerHTML = data.files.map(file => \`
                                <div class="file-item">
                                    <strong>\${file.originalName}</strong><br>
                                    Size: \${(file.size / 1024).toFixed(2)} KB<br>
                                    Type: \${file.mimetype}<br>
                                    Description: \${file.description}<br>
                                    <a href="/uploads/\${file.filename}" target="_blank">View File</a>
                                </div>
                            \`).join('');
                        }
                    });
            </script>
        </body>
        </html>
    `);
});

// Single file upload
app.post('/upload/single', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const fileInfo = {
            id: Date.now().toString(),
            filename: req.file.filename,
            originalName: req.file.originalname,
            mimetype: req.file.mimetype,
            size: req.file.size,
            description: req.body.description || '',
            uploadedAt: new Date().toISOString()
        };

        uploadedFiles.push(fileInfo);

        res.json({
            success: true,
            message: 'File uploaded successfully',
            file: fileInfo
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Multiple files upload
app.post('/upload', upload.array('files', 5), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'No files uploaded' });
        }

        const uploadedFileInfos = req.files.map(file => ({
            id: Date.now().toString() + Math.random(),
            filename: file.filename,
            originalName: file.originalname,
            mimetype: file.mimetype,
            size: file.size,
            description: req.body.description || '',
            uploadedAt: new Date().toISOString()
        }));

        uploadedFiles.push(...uploadedFileInfos);

        res.json({
            success: true,
            message: `${req.files.length} file(s) uploaded successfully`,
            files: uploadedFileInfos
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get list of uploaded files
app.get('/files', (req, res) => {
    res.json({
        success: true,
        files: uploadedFiles,
        count: uploadedFiles.length
    });
});

// Get specific file info
app.get('/files/:id', (req, res) => {
    const file = uploadedFiles.find(f => f.id === req.params.id);

    if (!file) {
        return res.status(404).json({ error: 'File not found' });
    }

    res.json({
        success: true,
        file
    });
});

// Delete file
app.delete('/files/:id', async (req, res) => {
    try {
        const fileIndex = uploadedFiles.findIndex(f => f.id === req.params.id);

        if (fileIndex === -1) {
            return res.status(404).json({ error: 'File not found' });
        }

        const file = uploadedFiles[fileIndex];

        // Delete file from filesystem
        const filePath = path.join(uploadsDir, file.filename);
        await fs.unlink(filePath);

        // Remove from registry
        uploadedFiles.splice(fileIndex, 1);

        res.json({
            success: true,
            message: 'File deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// File statistics
app.get('/stats', (req, res) => {
    const stats = {
        totalFiles: uploadedFiles.length,
        totalSize: uploadedFiles.reduce((sum, file) => sum + file.size, 0),
        types: {},
        recentUploads: uploadedFiles.slice(-5).reverse()
    };

    // Count file types
    uploadedFiles.forEach(file => {
        const type = file.mimetype.split('/')[0];
        stats.types[type] = (stats.types[type] || 0) + 1;
    });

    res.json({
        success: true,
        stats
    });
});

// Error handling for multer
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File too large. Maximum size is 5MB.' });
        }
        if (error.code === 'LIMIT_FILE_COUNT') {
            return res.status(400).json({ error: 'Too many files. Maximum 5 files allowed.' });
        }
    }

    res.status(500).json({ error: error.message });
});

app.listen(port, () => {
    console.log(`File upload demo server running at http://localhost:${port}`);
    console.log('Open http://localhost:3006 in your browser');
    console.log('API endpoints:');
    console.log('POST /upload/single');
    console.log('POST /upload (multiple)');
    console.log('GET /files');
    console.log('DELETE /files/:id');
    console.log('GET /stats');
});

// Export for testing
module.exports = app;