/**
 * Netlify Function: sanity-webhook
 * Receives Sanity webhook notifications and triggers a Netlify rebuild.
 *
 * Setup:
 *  1. In Sanity: sanity.io/manage → project → API → Webhooks → Add webhook
 *     URL: https://YOUR_SITE.netlify.app/.netlify/functions/sanity-webhook
 *     (or https://nomiwear.com/.netlify/functions/sanity-webhook once domain is attached)
 *     Trigger on: create, update, delete (document.types: product, post, page)
 *  2. In Netlify: create a build hook (Site settings → Build & deploy → Build hooks)
 *     and set its URL as env var NETLIFY_BUILD_HOOK.
 *  3. In Sanity webhook settings, set the secret and add it as SANITY_WEBHOOK_SECRET
 *     env var in Netlify to verify request signatures.
 */

exports.handler = async (event) => {
  // CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Sanity-Secret',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers };
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  // Optional: verify Sanity secret header
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  const incoming = event.headers['x-sanity-secret'];
  if (secret && incoming !== secret) {
    return { statusCode: 401, headers, body: JSON.stringify({ error: 'Invalid secret' }) };
  }

  const hookUrl = process.env.NETLIFY_BUILD_HOOK;
  if (!hookUrl) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: 'NETLIFY_BUILD_HOOK not configured' }) };
  }

  try {
    const payload = JSON.parse(event.body || '{}');
    const docType = payload?.body?.document?._type || payload?.body?.[0]?.document?._type || 'unknown';
    console.log('Sanity webhook received:', { type: docType, operation: payload?.body?.operation || 'unknown' });

    // Trigger Netlify rebuild
    const res = await fetch(hookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    console.log('Rebuild triggered, status:', res.status);

    return { statusCode: 200, headers, body: JSON.stringify({ success: true, rebuilt: res.ok }) };
  } catch (err) {
    console.error('sanity-webhook error:', err.message);
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
