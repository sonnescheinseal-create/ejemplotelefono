#!/usr/bin/env node
const ngrok = require('@ngrok/ngrok');
require('dotenv').config({ path: './.env' });

async function main() {
  const port = Number(process.argv[2] || process.env.NGROK_PORT || 3333);
  const authToken = process.env.NGROK_AUTHTOKEN || process.env.NGROK_AUTH_TOKEN;

  if (authToken) {
    await ngrok.authtoken(authToken);
  }

  try {
    const listener = await ngrok.forward({ addr: `localhost:${port}` });
    const url = listener.url();
    console.log('ngrok tunnel established:');
    console.log(`  ${url} -> http://localhost:${port}`);
    console.log('Press CTRL+C to stop ngrok.');

    process.on('SIGINT', async () => {
      await ngrok.disconnect();
      await ngrok.kill();
      process.exit(0);
    });
  } catch (error) {
    console.error('Failed to start ngrok tunnel:', error?.message || error);
    process.exit(1);
  }
}

main();
