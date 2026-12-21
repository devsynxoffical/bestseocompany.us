<?php
/**
 * Hostinger settings for the site's two PHP endpoints.
 * Edit these values in Hostinger → File Manager → public_html/api/config.php.
 */

// Where form submissions are emailed (free audit, contact, report requests, newsletter).
// Create this mailbox in Hostinger → Emails, or use any address you read.
const LEAD_EMAIL = 'info@bestseocompany.us';

// "From" address for those emails. Must be a mailbox on your domain or Hostinger may reject it.
const LEAD_FROM = 'noreply@bestseocompany.us';

// Optional: also POST every lead as JSON to a webhook (Zapier, Make, Slack, CRM). Leave '' to skip.
const LEAD_WEBHOOK_URL = '';

// Backup: every lead is also appended to a private CSV file outside the web root
// (public_html/../leads.csv), so no lead is lost if the email bounces. Read it in
// Hostinger File Manager, one folder above public_html. Set to '' to switch off.
const LEAD_LOG_FILE = __DIR__ . '/../../leads.csv';

// WhatsApp click counter: one line per click (UTC time, page, button placement), no IP or
// personal data, kept outside the web root (public_html/../whatsapp-clicks.csv).
// Totals: https://www.bestseocompany.us/api/wa-stats . Set to '' to switch the counter off.
const WA_LOG_FILE = __DIR__ . '/../../whatsapp-clicks.csv';
