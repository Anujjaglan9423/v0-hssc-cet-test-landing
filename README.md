# HSSC CET TEST landing

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/sditm12303-gmailcoms-projects/v0-hssc-cet-test-landing)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/v32Doy7pmel)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/sditm12303-gmailcoms-projects/v0-hssc-cet-test-landing](https://vercel.com/sditm12303-gmailcoms-projects/v0-hssc-cet-test-landing)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/v32Doy7pmel](https://v0.app/chat/v32Doy7pmel)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository

## Admin campaigns

Apply `scripts/019_admin_campaigns.sql` after the student communication preferences migration. Open **Admin → Campaigns** to send to opted-in students. Keep the tab open during a run. Use **Resume campaign** to continue the remaining queue after returning to the page.

Email uses the existing CET TEST Gmail settings. WhatsApp uses a Meta WhatsApp Business Platform sender and an approved marketing template with static text and no required parameters. Configure these server-only values in the deployment environment.

| Variable | Value |
| --- | --- |
| `CETTEST_WHATSAPP_GRAPH_VERSION` | Supported Meta Graph API version including the `v` prefix |
| `CETTEST_WHATSAPP_ACCESS_TOKEN` | Meta access token for the sending number |
| `CETTEST_WHATSAPP_PHONE_NUMBER_ID` | Meta phone number ID for the CET TEST sender |
| `CETTEST_WHATSAPP_CAMPAIGN_TEMPLATE` | Approved marketing template name |
| `CETTEST_WHATSAPP_CAMPAIGN_LANGUAGE` | Approved template language code such as `hi` |

**Accepted** records provider acceptance. A status of **Unverified** means the request may have reached the provider and the queue excludes it from retries.
