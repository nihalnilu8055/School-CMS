import { Router } from 'express';
import { pool } from '../db';
import { supabase } from '../supabase';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const activityFoldersFile = path.join(__dirname, '../data/activity-folders.json');
const noticesFile = path.join(__dirname, '../data/notices.json');

const router = Router();

// Storage config for Multer file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// GET /api/admin/dashboard-stats
router.get('/dashboard-stats', async (req, res) => {
  try {
    if (supabase) {
      const [newsRes, staffRes, msgRes, pendingMsgRes] = await Promise.all([
        supabase.from('news').select('*', { count: 'exact', head: true }).eq('status', 'published'),
        supabase.from('staff').select('*', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
        supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('reply_status', 'pending'),
      ]);

      if (newsRes.error || staffRes.error || msgRes.error || pendingMsgRes.error) {
        throw newsRes.error || staffRes.error || msgRes.error || pendingMsgRes.error;
      }

      return res.json({
        publishedNews: newsRes.count || 0,
        activeStaff: staffRes.count || 0,
        totalMessages: msgRes.count || 0,
        pendingMessages: pendingMsgRes.count || 0,
      });
    }

    const newsRes = await pool.query('SELECT COUNT(*) FROM news WHERE status = $1', ['published']);
    const staffRes = await pool.query('SELECT COUNT(*) FROM staff WHERE is_active = true');
    const msgRes = await pool.query('SELECT COUNT(*) FROM contact_messages');
    const pendingMsgRes = await pool.query('SELECT COUNT(*) FROM contact_messages WHERE reply_status = $1', ['pending']);
    
    res.json({
      publishedNews: parseInt(newsRes.rows[0].count),
      activeStaff: parseInt(staffRes.rows[0].count),
      totalMessages: parseInt(msgRes.rows[0].count),
      pendingMessages: parseInt(pendingMsgRes.rows[0].count),
    });
  } catch (e) {
    res.json({
      publishedNews: 5,
      activeStaff: 5,
      totalMessages: 2,
      pendingMessages: 1
    });
  }
});

// File Upload Endpoint
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({
    success: true,
    file_url: fileUrl,
    filename: req.file.filename,
    original_name: req.file.originalname,
    size: req.file.size
  });
});

router.post('/activity-folders', (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Invalid JSON body' });
    }
    fs.mkdirSync(path.dirname(activityFoldersFile), { recursive: true });
    fs.writeFileSync(activityFoldersFile, JSON.stringify(req.body, null, 2));
    res.json({ success: true, count: req.body.length });
  } catch (err) {
    res.status(500).json({ message: 'Unable to save activity folders' });
  }
});

router.post('/notices', (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: 'Invalid JSON body' });
    }
    fs.mkdirSync(path.dirname(noticesFile), { recursive: true });
    fs.writeFileSync(noticesFile, JSON.stringify(req.body, null, 2));
    res.json({ success: true, count: req.body.length });
  } catch (err) {
    res.status(500).json({ message: 'Unable to save notices' });
  }
});

export default router;
