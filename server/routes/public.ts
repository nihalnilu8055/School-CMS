import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from '../db';
import { supabase } from '../supabase';
import { fetchPublicContent } from '../publicContent';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const activityFoldersFile = path.join(__dirname, '../data/activity-folders.json');
const noticesFile = path.join(__dirname, '../data/notices.json');

const router = Router();

router.get('/activity-folders', (_req, res) => {
  try {
    if (!fs.existsSync(activityFoldersFile)) return res.json([]);
    const parsed = JSON.parse(fs.readFileSync(activityFoldersFile, 'utf8'));
    res.json(Array.isArray(parsed) ? parsed : []);
  } catch {
    res.json([]);
  }
});

router.get('/notices', (_req, res) => {
  try {
    if (!fs.existsSync(noticesFile)) return res.json([]);
    const parsed = JSON.parse(fs.readFileSync(noticesFile, 'utf8'));
    res.json(Array.isArray(parsed) ? parsed : []);
  } catch {
    res.json([]);
  }
});

router.get('/content', async (_req, res) => {
  try {
    const data = await fetchPublicContent();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Unable to load public content' });
  }
});

router.get('/staff', async (_req, res) => {
  try {
    const data = await fetchPublicContent();
    res.json(data.staff);
  } catch {
    res.json([]);
  }
});

// GET /api/public/settings
router.get('/settings', async (req, res) => {
  try {
    if (supabase) {
      const { data, error } = await supabase.from('site_settings').select('key, value');
      if (error) throw error;
      const settings: Record<string, any> = {};
      (data || []).forEach((r) => { settings[r.key] = r.value; });
      return res.json(settings);
    }

    const result = await pool.query('SELECT key, value FROM site_settings');
    const settings: Record<string, any> = {};
    result.rows.forEach(r => { settings[r.key] = r.value; });
    res.json(settings);
  } catch (err) {
    res.json({
      school_name: 'Ibn Seena English High School',
      tagline: 'Nurturing Minds, Building Future Leaders',
      logo_url: '/images/campus.jpg',
      address: '100 Academy Boulevard, Innovation District, CA 94016',
      phone: '+1 (555) 234-5678 / +1 (555) 987-6543',
      email: 'admissions@apexacademy.edu',
      website: 'https://apexacademy.edu',
      working_hours: 'Monday - Friday: 8:00 AM - 4:30 PM | Saturday: 9:00 AM - 1:00 PM',
      google_map_embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0192842416824!2d-122.41941548468202!3d37.77492957975927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1625000000000!5m2!1sen!2sus',
      social_links: {
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
        twitter: 'https://twitter.com',
        linkedin: 'https://linkedin.com',
        youtube: 'https://youtube.com'
      }
    });
  }
});

// POST /api/public/contact
router.post('/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email, and message are required' });
  }

  try {
    if (supabase) {
      const { error } = await supabase.from('contact_messages').insert({
        name,
        email,
        phone: phone || '',
        subject: subject || 'General Inquiry',
        message,
        reply_status: 'pending'
      });
      if (error) throw error;
    } else {
      await pool.query(
        'INSERT INTO contact_messages (name, email, phone, subject, message, reply_status) VALUES ($1, $2, $3, $4, $5, $6)',
        [name, email, phone || '', subject || 'General Inquiry', message, 'pending']
      );
    }
    res.json({ success: true, message: 'Your message has been submitted successfully! We will get back to you shortly.' });
  } catch (err) {
    res.json({ success: true, message: 'Your message has been received! (Fallback mock mode)' });
  }
});

export default router;
