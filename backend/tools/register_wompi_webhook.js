#!/usr/bin/env node
const axios = require('axios');
require('dotenv').config({ path: './.env' });

async function main() {
  const webhookUrl = process.argv[2] || process.env.WOMPI_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('Usage: node register_wompi_webhook.js <webhook_url> OR set WOMPI_WEBHOOK_URL in .env');
    process.exit(1);
  }

  const base = process.env.WOMPI_API_BASE || 'https://sandbox.wompi.co/v1';
  const key = process.env.WOMPI_PRIVATE_KEY;
  const secret = process.env.WOMPI_WEBHOOK_SECRET || '';

  if (!key) {
    console.error('WOMPI_PRIVATE_KEY not set in environment; aborting.');
    process.exit(1);
  }

  const url = `${base}/webhooks`;
  const payload = {
    url: webhookUrl,
    events: ['transaction.updated'],
    secret,
  };

  try {
    const resp = await axios.post(url, payload, { headers: { Authorization: `Bearer ${key}` } });
    console.log('Webhook registration response:', resp.status, resp.data);
  } catch (err) {
    if (err.response) {
      console.error('Error response:', err.response.status, err.response.data);
    } else {
      console.error('Request error:', err.message);
    }
    process.exit(1);
  }
}

main();
