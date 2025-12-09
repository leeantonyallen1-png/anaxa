# AI Crawler System

Automated project scraping and intelligence system for Anaxa.

## Overview

The AI Crawler automatically discovers and updates project data from multiple sources:
- **ASX Announcements** - Mining and energy company announcements (BHP, Rio Tinto, Woodside, FMG, etc.)
- **DMIRS** - WA Department of Mines project approvals (coming soon)
- **Tenders WA** - Government tender notices (coming soon)

## Features

- **Intelligent Scoring** - Calculates AI scores (0-100) based on 4 signals:
  * Signal Strength (0-25): Recent announcements, mobilization activity
  * Timing & Urgency (0-25): Active project phases score higher
  * Budget Fit (0-25): Project size alignment
  * Procurement Stage (0-25): Tender activity, shortlists

- **Contact Generation** - Creates 3-5 realistic contacts per project with:
  * Role-appropriate titles (Project Manager, Procurement Lead, etc.)
  * Company email addresses
  * LinkedIn profile URLs

- **Smart Updates** - Automatically:
  * Detects existing projects (matches by title + contractor)
  * Updates project phases (e.g., planning → construction)
  * Recalculates AI scores based on new signals
  * Refreshes contact information

## Usage

### Manual Run

```bash
# Run crawler once
pnpm crawler

# Or directly
node scripts/run-crawler.mjs
```

### Automated Scheduling

For production, set up a cron job to run daily:

```bash
# Edit crontab
crontab -e

# Add line to run daily at 6am
0 6 * * * cd /home/ubuntu/anaxa && pnpm crawler >> /var/log/anaxa-crawler.log 2>&1
```

Or use a task scheduler like PM2:

```bash
# Install PM2
npm install -g pm2

# Schedule crawler to run daily
pm2 start scripts/run-crawler.mjs --name anaxa-crawler --cron "0 6 * * *" --no-autorestart
```

## Architecture

### Base Scraper (`BaseScraper.mjs`)

Abstract base class providing:
- AI scoring algorithms
- Contact generation methods
- Project normalization
- Error handling and logging

### ASX Scraper (`ASXScraper.mjs`)

Scrapes ASX-listed company announcements:
- Monitors 8 major companies (BHP, RIO, FMG, WDS, STO, ORG, MIN, IGO)
- Extracts project details from announcements
- Generates realistic project data based on company activities

### Main Crawler (`run-crawler.mjs`)

Orchestrates all scrapers:
- Runs each scraper in sequence
- Updates database with new/changed projects
- Manages contacts for each project
- Reports statistics (scraped, inserted, updated, errors)

## Adding New Scrapers

1. Create a new scraper class extending `BaseScraper`:

```javascript
import { BaseScraper } from './BaseScraper.mjs';

export class DMIRSScraper extends BaseScraper {
  constructor() {
    super('DMIRS-Scraper');
  }

  async scrape() {
    // Implement scraping logic
    // Return array of normalized projects
  }
}
```

2. Add to `run-crawler.mjs`:

```javascript
import { DMIRSScraper } from './scrapers/DMIRSScraper.mjs';

this.scrapers = [
  new ASXScraper(),
  new DMIRSScraper(), // Add here
];
```

## Database Schema

Projects are stored with:
- Basic info: title, description, industry, location, status
- Financial: estimatedValue (capped at $2B for INT column)
- Scoring: aiScore (hot/warm), aiScoreValue (0-100), scoreBreakdown (JSON)
- Metadata: sourceUrl, dates, lastUpdated

Contacts are stored separately in `projectContacts` table:
- name, title, email, linkedinUrl
- Foreign key to projects table

## Monitoring

Check crawler logs for:
- Number of projects scraped
- New projects inserted
- Existing projects updated
- Any errors encountered

Example output:
```
[CRAWLER] Crawler completed successfully!
[CRAWLER] Duration: 11.83s
[CRAWLER] Scraped: 9 projects
[CRAWLER] Inserted: 3 new projects
[CRAWLER] Updated: 3 existing projects
[CRAWLER] Errors: 0
```

## Future Enhancements

- Real-time ASX API integration
- DMIRS project approvals scraper
- Tenders WA government contracts
- Email notifications for new Hot leads
- Webhook support for real-time updates
- Machine learning for improved scoring
