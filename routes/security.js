const express = require('express');
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get active sessions
router.get('/sessions', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, device_info, ip_address, created_at, expires_at, is_active
       FROM sessions 
       WHERE user_id = $1 
       ORDER BY created_at DESC`,
      [req.user.userId]
    );

    res.json({ sessions: result.rows });
  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Terminate session
router.delete('/sessions/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      'UPDATE sessions SET is_active = FALSE WHERE id = $1 AND user_id = $2',
      [id, req.user.userId]
    );

    res.json({ message: 'Session terminated' });
  } catch (error) {
    console.error('Terminate session error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get security logs
router.get('/logs', authenticateToken, async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;

    const result = await pool.query(
      `SELECT action, details, ip_address, created_at
       FROM security_logs 
       WHERE user_id = $1 
       ORDER BY created_at DESC 
       LIMIT $2`,
      [req.user.userId, limit]
    );

    res.json({ logs: result.rows });
  } catch (error) {
    console.error('Get security logs error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Toggle two-factor authentication
router.put('/2fa', authenticateToken, async (req, res) => {
  try {
    const { enabled } = req.body;

    await pool.query(
      'UPDATE users SET two_factor_enabled = $1 WHERE id = $2',
      [enabled, req.user.userId]
    );

    res.json({ message: `Two-factor authentication ${enabled ? 'enabled' : 'disabled'}` });
  } catch (error) {
    console.error('Toggle 2FA error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Toggle biometric authentication
router.put('/biometric', authenticateToken, async (req, res) => {
  try {
    const { enabled } = req.body;

    await pool.query(
      'UPDATE users SET biometric_enabled = $1 WHERE id = $2',
      [enabled, req.user.userId]
    );

    res.json({ message: `Biometric authentication ${enabled ? 'enabled' : 'disabled'}` });
  } catch (error) {
    console.error('Toggle biometric error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

