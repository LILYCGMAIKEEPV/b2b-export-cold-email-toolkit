# B2B Export Cold Email Toolkit & Deliverability CLI

> Zero-dependency Node.js CLI to audit **MX / SPF / DKIM / DMARC** cold-email deliverability + battle-tested **B2B export cold email templates** (English, German, Spanish, and Chinese) and **English Proforma Invoice (PI)** checklists for factories, wholesalers, and international sales teams.

Maintained by **[FUtra AI](https://futratrade.com/en)** — an all-in-one browser workbench for live Google Maps buyer discovery, BYO SMTP/IMAP cold outreach, 14-language WhatsApp translation, and English PI quotes.

---

## Quick Start: Audit Any Domain in 2 Seconds

Requires Node.js 18+ (zero external npm packages needed):

```bash
git clone https://github.com/LILYCGMAIKEEPV/b2b-export-cold-email-toolkit.git
cd b2b-export-cold-email-toolkit

# Check your own sender domain or verify a buyer domain's MX record
node bin/check-domain.mjs yourcompany.com
node bin/check-domain.mjs procurement@buyer-company.de
```

Example output:

```text
B2B Export Email Deliverability Audit — futratrade.com
======================================================
Deliverability Score : 100/100
MX Records           : OK (2 records)
SPF                  : OK — v=spf1 ... ~all
DKIM (common check)  : OK (selector: default)
DMARC                : OK — v=DMARC1; p=quarantine; ...
```

---

## What's Included

| Resource | File | Best For |
|---|---|---|
| **MX / SPF / DKIM / DMARC CLI** | [`bin/check-domain.mjs`](./bin/check-domain.mjs) | Pre-send sender health check & buyer domain MX verification |
| **English B2B Outreach & 3/7/14 Follow-Ups** | [`templates/en-first-touch-factory.md`](./templates/en-first-touch-factory.md) | Manufacturers, OEM/ODM suppliers, wholesalers |
| **German & Spanish Export Templates** | [`templates/de-es-localized-outreach.md`](./templates/de-es-localized-outreach.md) | Higher reply rates in DACH, Spain, and LATAM |
| **English Proforma Invoice (PI) Checklist** | [`templates/proforma-invoice-checklist.md`](./templates/proforma-invoice-checklist.md) | Standard FOB/CIF/DDP quoting without missing clauses |

---

## B2B Export Deliverability Rules (2026)

1. **Always verify MX before sending**: Never mail scraped lists without verifying live domain MX records and excluding generic traps (`noreply@`, `support@`, `privacy@`).
2. **Start at 20–30 tailored emails/day on new domains**: Warm up gradually over 2 weeks before scaling to 50–200/day or rotating across multiple mailboxes.
3. **Never send from unauthenticated domains**: Pass SPF + DKIM + DMARC before launching any sequence.
4. **Auto-pause follow-ups on reply**: Stop Day-3 / Day-7 / Day-14 nudges immediately once a buyer responds.

---

## Related Guides & Automated Workbench

If you want to run the entire B2B export workflow in one browser tab instead of stitching scripts together:

- **[Google Maps Email Scraper Guide (Live Website & MX Verification)](https://futratrade.com/en/guides/google-maps-email-scraper)** — Extract verified corporate emails from Google Maps listings with zero wasted credits on empty rows.
- **[B2B Export Lead Generation Playbook (2026)](https://futratrade.com/en/guides/export-lead-generation)** — End-to-end guide from live buyer discovery and BYO SMTP outreach to WhatsApp 14-language translation and English PI quotes.
- **[FUtra AI Live Workbench (Free 10-Credit Trial, No Card)](https://futratrade.com/en)** — Live overseas buyer discovery, BYO Gmail/Corporate SMTP & IMAP inbox sync, TikTok/IG creator outreach, and 8 voice AI trade employees.
- **[Transparent USD Pricing](https://futratrade.com/en/pricing)** — Free (\$0), Basic (\$49/mo), Scale (\$99/mo), Pro (\$199/mo).

---

## 中文简介（外贸开发信模板库 + 邮箱进箱体检脚本）

本开源工具箱面向外贸工厂、工贸一体企业与外贸 SOHO，内置零依赖的 **MX / SPF / DKIM / DMARC 域名体检脚本** 以及可直接套用的 **英/德/西多语种 B2B 开发信与 3/7/14 天跟进模板**、**标准英文 PI 形式发票核对清单**。

- [Google Maps 邮箱实时提取与 MX 核验指南](https://futratrade.com/guides/google-maps-email-scraper)
- [2026 外贸客户开发全流程实战指南](https://futratrade.com/guides/export-lead-generation)
- [FUtra AI · 富贸AI寻客（免费领 10 积分实测）](https://futratrade.com/)

## License

MIT
