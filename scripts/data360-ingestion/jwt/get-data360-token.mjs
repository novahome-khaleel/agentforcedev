
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectDir = path.resolve(scriptDir, '..');
const envPath = path.join(projectDir, '.env');
const tokenPath = path.join(projectDir, 'data360-access.token');

function stop(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

async function postForm(url, values) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams(values)
  });

  const result = await response.json();

  if (!response.ok) {
    stop(`Authentication failed (${response.status}): ${
      result.error_description || result.error || 'Unknown error'
    }`);
  }

  return result;
}

async function main() {
  if (!fs.existsSync(envPath)) {
    stop(`.env file not found: ${envPath}`);
  }

  process.loadEnvFile(envPath);

  const {
    SF_CLIENT_ID,
    SF_USERNAME,
    SF_LOGIN_URL,
    SF_PRIVATE_KEY_PATH
  } = process.env;

  for (const [name, value] of Object.entries({
    SF_CLIENT_ID,
    SF_USERNAME,
    SF_LOGIN_URL,
    SF_PRIVATE_KEY_PATH
  })) {
    if (!value || value.startsWith('YOUR_')) {
      stop(`Configure ${name} in your local .env file.`);
    }
  }

  if (!fs.existsSync(SF_PRIVATE_KEY_PATH)) {
    stop('Private key file was not found. Check SF_PRIVATE_KEY_PATH.');
  }

  const privateKey = fs.readFileSync(SF_PRIVATE_KEY_PATH, 'utf8');
  const now = Math.floor(Date.now() / 1000);

  const encode = (value) =>
    Buffer.from(JSON.stringify(value)).toString('base64url');

  const header = encode({ alg: 'RS256', typ: 'JWT' });

  const claims = encode({
    iss: SF_CLIENT_ID,
    sub: SF_USERNAME,
    aud: SF_LOGIN_URL.replace(/\/$/, ''),
    exp: now + 180
  });

  const unsignedJwt = `${header}.${claims}`;

  const signature = crypto
    .sign('RSA-SHA256', Buffer.from(unsignedJwt), privateKey)
    .toString('base64url');

  const assertion = `${unsignedJwt}.${signature}`;

  console.log('Step 1: Authenticating with Salesforce...');

  const salesforce = await postForm(
    `${SF_LOGIN_URL.replace(/\/$/, '')}/services/oauth2/token`,
    {
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    }
  );

  if (!salesforce.access_token || !salesforce.instance_url) {
    stop('Salesforce response is missing access_token or instance_url.');
  }

  console.log('Salesforce authentication successful.');
  console.log('Step 2: Requesting Data 360 access token...');

  const data360 = await postForm(
    `${salesforce.instance_url}/services/a360/token`,
    {
      grant_type: 'urn:salesforce:grant-type:external:cdp',
      subject_token: salesforce.access_token,
      subject_token_type:
        'urn:ietf:params:oauth:token-type:access_token'
    }
  );

  if (!data360.access_token) {
    stop('Data 360 response did not contain an access token.');
  }

  fs.writeFileSync(
    tokenPath,
    JSON.stringify({
      access_token: data360.access_token,
      token_type: data360.token_type || 'Bearer',
      instance_url: data360.instance_url || null,
      expires_in: data360.expires_in || null
    }, null, 2),
    { mode: 0o600 }
  );

  console.log('Data 360 authentication successful.');
  console.log(`Token saved locally: ${tokenPath}`);
  console.log('Token value has not been displayed.');
}

main().catch((error) => {
  console.error('Unexpected error:', error.message);
  process.exit(1);
});
