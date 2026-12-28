#!/usr/bin/env node
/**
 * Zero-dependency B2B Export Email Deliverability & MX/SPF/DKIM/DMARC Checker
 * Maintained by FUtra AI (https://futratrade.com/en)
 *
 * Usage:
 *   node bin/check-domain.mjs example.com
 *   node bin/check-domain.mjs sales@example.com
 */

import dns from 'node:dns/promises';

const DOH_ENDPOINT = 'https://cloudflare-dns.com/dns-query';
const COMMON_DKIM_SELECTORS = ['default', 'google', 'selector1', 'selector2', 'k1', 's1', 's2', 'dkim', 'mail', 'resend'];

function extractDomain(input = '') {
  const cleaned = String(input || '').trim().toLowerCase();
  if (!cleaned) return '';
  if (cleaned.includes('@')) return cleaned.split('@').pop().replace(/[^a-z0-9.-]/g, '');
  return cleaned
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .replace(/[^a-z0-9.-]/g, '');
}

async function resolveMxSafe(domain) {
  try {
    const rows = await dns.resolveMx(domain);
    return rows.map((r) => `${r.priority} ${r.exchange}`);
  } catch {
    try {
      const res = await fetch(`${DOH_ENDPOINT}?name=${encodeURIComponent(domain)}&type=MX`, {
        headers: { Accept: 'application/dns-json' },
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) return [];
      const data = await res.json();
      return (data.Answer || []).filter((r) => Number(r.type) === 15).map((r) => String(r.data || '').trim());
    } catch {
      return [];
    }
  }
}

async function resolveTxtSafe(name) {
  try {
    const rows = await dns.resolveTxt(name);
    return rows.map((chunks) => chunks.join(''));
  } catch {
    try {
      const res = await fetch(`${DOH_ENDPOINT}?name=${encodeURIComponent(name)}&type=TXT`, {
        headers: { Accept: 'application/dns-json' },
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) return [];
      const data = await res.json();
      return (data.Answer || [])
        .filter((r) => Number(r.type) === 16)
        .map((r) => String(r.data || '').replace(/^"|"$/g, '').replace(/"\s*"/g, ''));
    } catch {
      return [];
    }
  }
}

async function auditDomain(rawInput) {
  const domain = extractDomain(rawInput);
  if (!domain || !domain.includes('.')) {
    console.error('Usage: node bin/check-domain.mjs <domain-or-email>');
    process.exit(1);
  }

  const [mxHosts, txtValues, dmarcValues] = await Promise.all([
    resolveMxSafe(domain),
    resolveTxtSafe(domain),
    resolveTxtSafe(`_dmarc.${domain}`),
  ]);

  const spfRecord = txtValues.find((v) => /^v=spf1\b/i.test(v)) || null;
  const dmarcRecord = dmarcValues.find((v) => /^v=DMARC1\b/i.test(v)) || null;

  let dkimSelector = null;
  for (const sel of COMMON_DKIM_SELECTORS) {
    const ans = await resolveTxtSafe(`${sel}._domainkey.${domain}`);
    if (ans.some((v) => /v=DKIM1|p=/i.test(v))) {
      dkimSelector = sel;
      break;
    }
  }

  let score = 0;
  const tips = [];
  if (mxHosts.length) score += 30;
  else tips.push('Add valid MX records before sending or receiving cold email.');

  if (spfRecord) {
    score += 25;
    if (/\+all\b/i.test(spfRecord)) {
      score -= 10;
      tips.push('Replace +all in SPF with ~all or -all to prevent spoofing.');
    }
  } else {
    tips.push('Publish a TXT SPF record (e.g. "v=spf1 include:_spf.google.com ~all").');
  }

  if (dkimSelector) score += 20;
  else tips.push('Enable DKIM signing in your mailbox provider (Google Workspace, Exmail, Aliyun, Zoho, or Outlook).');

  if (dmarcRecord) {
    score += 25;
    if (/p=none\b/i.test(dmarcRecord)) {
      tips.push('DMARC is in monitoring mode (p=none). Move to p=quarantine once reports are clean.');
    }
  } else {
    tips.push(`Publish a DMARC record at _dmarc.${domain} (e.g. "v=DMARC1; p=quarantine; pct=100").`);
  }

  console.log(`\nB2B Export Email Deliverability Audit — ${domain}`);
  console.log('='.repeat(54));
  console.log(`Deliverability Score : ${score}/100`);
  console.log(`MX Records           : ${mxHosts.length ? `OK (${mxHosts.length} record${mxHosts.length > 1 ? 's' : ''})` : 'MISSING'}`);
  console.log(`SPF                  : ${spfRecord ? `OK — ${spfRecord}` : 'MISSING'}`);
  console.log(`DKIM (common check)  : ${dkimSelector ? `OK (selector: ${dkimSelector})` : 'Not detected on common selectors'}`);
  console.log(`DMARC                : ${dmarcRecord ? `OK — ${dmarcRecord}` : 'MISSING'}`);
  if (tips.length) {
    console.log('\nRecommended Fixes:');
    tips.forEach((tip, i) => console.log(`  ${i + 1}. ${tip}`));
  } else {
    console.log('\nAll core DNS deliverability records look healthy for cold outreach.');
  }
  console.log('\nNeed automated Google Maps buyer discovery + BYO SMTP outreach?');
  console.log('Try FUtra AI free (10 verified leads, no card): https://futratrade.com/en\n');
}

auditDomain(process.argv[2]);
