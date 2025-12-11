# Anaxa Deployment Guide

## For Scheduled Tasks / Automation

### Repository Information
- **GitHub Repository:** https://github.com/leeantonyallen1-png/anaxa
- **Clone URL:** `https://github.com/leeantonyallen1-png/anaxa.git`

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/leeantonyallen1-png/anaxa.git
   cd anaxa
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Set up environment variables:**
   The following environment variables must be set:
   - `DATABASE_URL` - MySQL database connection string
   - `RESEND_API_KEY` - For email notifications
   - `OPENAI_API_KEY` - For AI scoring (optional)
   - Other variables as needed (see `.env.example`)

4. **Run the crawler:**
   ```bash
   pnpm crawler
   ```

### Crawler Details

**What it does:**
- Scrapes ASX announcements for new construction projects
- Calculates AI scores (Hot/Warm/Cold) for each project  
- Generates contact information with LinkedIn profiles
- Updates existing project phases and tracks changes in history
- Logs all operations (scraped, inserted, updated, errors)

**Expected Output:**
```
[CRAWLER] Starting AI Crawler...
[CRAWLER] Inserted new project: Project Name
[CRAWLER] Updated project: Another Project (Planning → Construction)
[CRAWLER] ============================================================
[CRAWLER] Crawler completed successfully!
[CRAWLER] Duration: 12.34s
[CRAWLER] Scraped: 25 projects
[CRAWLER] Inserted: 5 new projects
[CRAWLER] Updated: 3 existing projects
[CRAWLER] Errors: 0
[CRAWLER] ============================================================
```

### For Scheduled Execution

**Recommended cron schedule:** Daily at 6 AM
```bash
0 6 * * * cd /path/to/anaxa && pnpm crawler >> /var/log/anaxa-crawler.log 2>&1
```

**One-time execution command:**
```bash
cd /home/ubuntu/anaxa && pnpm crawler
```

### Troubleshooting

- **"DATABASE_URL not set"**: Ensure environment variables are exported before running
- **"pnpm: command not found"**: Install pnpm globally: `npm install -g pnpm`
- **Database connection errors**: Verify DATABASE_URL format and credentials
- **No projects scraped**: Check ASX website availability and scraper configuration

### Project Structure

```
anaxa/
├── client/              # React frontend
├── server/              # Express backend with TRPC
│   └── routers/        # API routes
├── scripts/            # Automation scripts
│   ├── run-crawler.mjs # Main crawler orchestrator
│   └── scrapers/       # Individual scrapers (ASX, etc.)
├── shared/             # Shared types and constants
└── package.json        # Dependencies and scripts
```

### Support

For issues or questions, contact: leeantonyallen1@gmail.com
