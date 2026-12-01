'use strict';

const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const projectDir = __dirname;
const envFile = path.join(projectDir, '.env');

function requireEnv(name) {
    const value = process.env[name];
    if (!value || value.startsWith('YOUR_')) {
        throw new Error(`Set ${name} in ${envFile} before running ingestion.`);
    }

    return value;
}

function loadAccessToken() {
    const javaFile = path.join(projectDir, 'jwt', 'JwtAssertion.java');
    const java = spawnSync(process.env.JAVA_EXECUTABLE || 'java', [javaFile], {
        encoding: 'utf8',
        windowsHide: true
    });

    if (java.error) {
        throw new Error(`Could not start Java: ${java.error.message}`);
    }

    if (java.status !== 0) {
        throw new Error(
            `JWT signing failed. Check the JKS path, alias, and passwords.\n${java.stderr.trim()}`
        );
    }

    const assertion = java.stdout.trim();
    if (!assertion) {
        throw new Error('Java JWT signer returned an empty assertion.');
    }

    const loginUrl = requireEnv('SF_LOGIN_URL').replace(/\/+$/, '');
    const tokenUrl = new URL('/services/oauth2/token', loginUrl);
    const form = new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion
    });

    return fetch(tokenUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: form
    }).then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result.access_token) {
            const reason = result.error_description || result.error || response.statusText;
            throw new Error(`Salesforce JWT authentication failed: ${reason}`);
        }

        return result.access_token;
    });
}

async function main() {
    if (!fs.existsSync(envFile)) {
        throw new Error(
            `Missing ${envFile}. Copy .env.example to .env and fill in the local settings.`
        );
    }

    process.loadEnvFile(envFile);

    const ingestUrl = new URL(requireEnv('DATA360_INGEST_URL'));
    if (ingestUrl.protocol !== 'https:') {
        throw new Error('DATA360_INGEST_URL must use HTTPS.');
    }

    const payloadArgument = process.argv[2] || 'payloads/sample-transactions.json';
    const payloadPath = path.resolve(projectDir, payloadArgument);
    const payload = JSON.parse(fs.readFileSync(payloadPath, 'utf8'));

    if (!payload || !Array.isArray(payload.data) || payload.data.length === 0) {
        throw new Error('Payload must contain a non-empty "data" array.');
    }

    const accessToken = await loadAccessToken();
    const response = await fetch(ingestUrl, {
        method: 'POST',
        headers: {
            authorization: `Bearer ${accessToken}`,
            'content-type': 'application/json'
        },
        body: JSON.stringify(payload)
    });
    const responseBody = await response.text();

    if (!response.ok) {
        throw new Error(
            `Data 360 ingestion failed (HTTP ${response.status}): ${responseBody.slice(0, 1000)}`
        );
    }

    console.log(`Ingestion request accepted (HTTP ${response.status}).`);
    if (responseBody) {
        console.log(responseBody);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
