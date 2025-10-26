const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { formatFileSize, getFileType } = require('../utils/helpers');

const router = express.Router();
const UPLOAD_DIR = process.env.UPLOAD_DIR || './uploads';

// Ensure upload directory exists
async function ensureUploadDir() {
  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
  } catch (error) {
    console.error('Error creating upload directory:', error);
  }
}
ensureUploadDir();

// Get all files
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM files WHERE user_id = $1 ORDER BY upload_date DESC',
      [req.user.userId]
    );

    const files = result.rows.map(file => ({
      ...file,
      size: formatFileSize(file.size)
    }));

    res.json({ files });
  } catch (error) {
    console.error('Get files error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Upload file
router.post('/upload', authenticateToken, async (req, res) => {
  try {
    const { name, originalName, size, fileType, mimeType } = req.body;

    if (!name || !originalName || !size) {
      return res.status(400).json({ error: 'File information is required' });
    }

    // Get file extension
    const ext = originalName.split('.').pop();
    const fileTypeDetected = getFileType(ext);

    const result = await pool.query(
      `INSERT INTO files (user_id, name, original_name, file_type, size, path, mime_type)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        req.user.userId,
        name,
        originalName,
        fileTypeDetected,
        parseInt(size),
        `${UPLOAD_DIR}/${name}`,
        mimeType
      ]
    );

    res.status(201).json({
      message: 'File uploaded successfully',
      file: {
        ...result.rows[0],
        size: formatFileSize(result.rows[0].size)
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete file
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Get file info
    const fileResult = await pool.query(
      'SELECT * FROM files WHERE id = $1 AND user_id = $2',
      [id, req.user.userId]
    );

    if (fileResult.rows.length === 0) {
      return res.status(404).json({ error: 'File not found' });
    }

    const file = fileResult.rows[0];

    // Delete file from database
    await pool.query('DELETE FROM files WHERE id = $1', [id]);

    // Optionally delete physical file
    try {
      await fs.unlink(file.path);
    } catch (err) {
      console.error('Error deleting file:', err);
    }

    res.json({ message: 'File deleted successfully' });
  } catch (error) {
    console.error('Delete file error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get storage statistics
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        COUNT(*) as total_files,
        SUM(size) as total_size,
        COUNT(CASE WHEN file_type = 'Image' THEN 1 END) as image_count,
        COUNT(CASE WHEN file_type = 'Video' THEN 1 END) as video_count,
        COUNT(CASE WHEN file_type = 'Document' OR file_type = 'PDF' THEN 1 END) as document_count
       FROM files 
       WHERE user_id = $1`,
      [req.user.userId]
    );

    const stats = result.rows[0];

    res.json({
      totalFiles: parseInt(stats.total_files) || 0,
      totalSize: formatFileSize(parseInt(stats.total_size) || 0),
      imageCount: parseInt(stats.image_count) || 0,
      videoCount: parseInt(stats.video_count) || 0,
      documentCount: parseInt(stats.document_count) || 0
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

