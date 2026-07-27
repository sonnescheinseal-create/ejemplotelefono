#!/usr/bin/env node
const axios = require('axios');
const crypto = require('crypto');
require('dotenv').config({ path: './.env' });

async function main() {
  const url = process.argv[2] || 'http://localhost:3333/webhooks/wompi';
  const secret = process.env.WOMPI_WEBHOOK_SECRET || '';

  const payload = {
    event: 'transaction.updated',
    data: {
      id: process.argv[3] || `sim_${Date.now()}`,
      status: 'APPROVED',
    },
  };

  const raw = JSON.stringify(payload);
  const signature = secret ? crypto.createHmac('sha256', secret).update(raw).digest('hex') : '';

  try {
    const res = await axios.post(url, payload, { headers: { 'x-wompi-signature': signature } });
    console.log('Webhook sent. Status:', res.status, res.data);
  } catch (err) {
    console.error('Error sending webhook:', err.message || err);
    if (err.response) console.error('Response:', err.response.status, err.response.data);
  }
}

main();
