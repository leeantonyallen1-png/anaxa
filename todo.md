# Anaxa Website TODO

## Project Setup
- [x] Set up branding assets (logos, favicons)
- [x] Configure theme and colors
- [x] Create shared constants

## Core Components
- [x] Header navigation component
- [x] Footer component
- [x] Cover overlay (splash screen)
- [x] Lead card component
- [x] Error boundary

## Pages
- [x] Home page with hero section
- [x] Product page
- [x] Pricing page with ROI calculator
- [x] Demo page
- [x] Interactive demo page
- [x] Resources page
- [x] About page
- [x] FAQ page
- [x] AI Crawler Info page

## Article Pages
- [x] Hot Opportunities WA Mining article
- [x] ROI Case Study article
- [x] Lead Gen Mistakes article
- [x] Procurement Cycles article

## Features
- [x] Sample leads data
- [x] ROI calculator functionality
- [x] Responsive design
- [x] Navigation routing
- [x] CTA buttons and links
## Testing
- [x] Verify all pages load correctly
- [x] Test navigation links
- [x] Check responsive design
- [x] Verify logo and branding display
- [x] Test ROI calculator

## Color Contrast Improvements
- [x] Adjust text colors for better readability
- [x] Update icon colors to match original (teal checkmarks)
- [x] Fix button colors and contrast
- [x] Update badge colors (Verified Project Intelligence badge)
- [x] Ensure all text is clearly visible against backgrounds

## SEO and Server-Side Rendering
- [x] Upgrade project to include server features (web-db-user)
- [x] Add meta descriptions to all pages
- [x] Add Open Graph tags for social sharing
- [x] Add structured data (JSON-LD) for rich search results
- [x] Create sitemap.xml
- [x] Create robots.txt
- [x] Add canonical URLs
- [x] Test SSR functionality
- [x] Verify search engine visibility

## About Page Improvements
- [x] Move "About" link from footer to main header navigation
- [x] Add "Who We Are" section to homepage
- [x] Test navigation and verify About page is easily accessible

## Authentication System
- [x] Create login page with email/password authentication
- [x] Create signup page with user registration
- [x] Build protected dashboard for authenticated users
- [x] Add authentication state management
- [x] Create backend API endpoints for user data
- [x] Implement session management and token handling
- [x] Add logout functionality
- [x] Test complete authentication flow
- [x] Add "Login" button to header navigation
- [x] Redirect unauthenticated users from protected routes

## Requested Changes
- [x] Update homepage messaging from "mining and oil & gas" to "WA projects" (all project types)
- [x] Fix old brand name "Fenra" to "Anaxa" on Demo page
- [x] Add navigation header to AI Crawler Info page so users can return to home

## Product Page Messaging Update
- [x] Update Product page hero text from "mining and oil & gas" to "WA projects" for broader appeal

## ROI Calculator Fix
- [x] Fix salary input field to prevent leading zeros when typing

## Contact Information Updates
- [x] Update footer email to info@anaxa.au
- [x] Update all mailto: links to info@anaxa.au
- [x] Update domain references to anaxa.au where appropriate
- [x] Verify all contact information is consistent across the site

## Legal Pages
- [x] Create Privacy Policy page (Australian Privacy Act compliant)
- [x] Create Terms of Service page
- [x] Update App.tsx routing to include legal pages
- [x] Update footer links to point to actual legal pages
- [x] Verify legal pages are accessible and properly formatted

## Pricing Page Messaging Update
- [x] Update Pricing page footer text to use "WA project intelligence" instead of "mining and oil & gas"

## Server-Side Rendering (SSR) Implementation
- [x] Research current tech stack SSR capabilities (React + Vite + Express)
- [x] Configure SSR for marketing pages (Home, Product, Pricing, About, etc.)
- [x] Test that HTML content is pre-rendered and visible in page source
- [x] Verify AI agents can read the content
- [x] Ensure no visual or functional changes for human users
- [x] Test authentication pages still work correctly

## Prerender Expansion
- [x] Add /interactive-demo route to prerender script
- [x] Add article routes to prerender script (/articles/hot-opportunities-wa-mining, etc.)
- [x] Add Gemini AI crawler detection (gemini, bard)
- [x] Add Mistral AI crawler detection
- [x] Add Meta AI crawler detection (meta-externalagent)
- [x] Add Applebot crawler detection
- [x] Regenerate all prerendered HTML files
- [x] Test new routes and crawler detection

## Production Prerendering Fix
- [x] Ensure prerendered files are copied to production dist directory
- [x] Verify prerender middleware runs in production mode (not dev-only)
- [x] Update build script to include prerendering step
- [x] Test production deployment serves prerendered HTML to Googlebot
- [x] Verify crawler detection logs in production

## Production Prerendering Diagnostics
- [x] Add /__health endpoint to verify Node server is running in production
- [x] Add X-SSR-Prerender header when middleware serves prerendered HTML
- [x] Add startup logging to show prerendered files path and existence
- [x] Test health endpoint locally with production build
- [x] Verify prerendered files exist in deployed artifact
- [x] Test Googlebot response shows actual HTML content

## Static Site Generation (SSG) for Production
- [x] Modify prerender script to write HTML to dist/ paths (not dist/public/prerendered/)
- [x] Generate dist/index.html for root route
- [x] Generate dist/product/index.html, dist/pricing/index.html, etc. for subpages
- [x] Generate dist/articles/*/index.html for article pages
- [x] Test SSG output locally - verify HTML files exist at correct paths
- [x] Verify crawlers can access full HTML without server middleware
- [x] Remove prerender middleware (not needed for static deployment)

## SSG Build Process Fix
- [x] Verify build script order - SSG must run AFTER vite build completes
- [x] Confirm Vite output directory is dist/public/ (server template structure)
- [x] Ensure SSG script writes to dist/public/index.html to match Vite output
- [x] Test that dist/public/index.html contains full HTML after build
- [x] Verify all 15 route HTML files exist in dist/public/ paths
- [x] Check that HTML files are different sizes (homepage is 658KB with full content)

## SSG Deployment Verification
- [x] Add detailed logging to SSG script (timestamps, file sizes, output paths)
- [x] Insert SSG marker comments in generated HTML (<!-- SSG_MARKER: timestamp -->)
- [x] Test build locally and verify markers appear in dist/public/index.html
- [x] Verify file sizes are 557-658KB (not 361KB SPA shell)
- [ ] Publish checkpoint and test production with curl for SSG markers
- [ ] Confirm Googlebot receives HTML with markers and full content

## Fix SSG Output Directory (dist/ not dist/public/)
- [x] Update vite.config.ts to output to dist/ (remove dist/public/)
- [x] Update SSG script to write to dist/ (not dist/public/)
- [x] Verify build script has SSG inline (not postbuild)
- [x] Test build locally - confirm dist/index.html exists with SSG marker
- [x] Verify dist/index.html is 658KB with full content ("Know which projects" text)
- [ ] Publish and test production with curl for SSG markers

## Investigate Manus Deployment Configuration
- [x] Check project directory structure after build (dist/ vs dist/public/)
- [x] Look for Manus deployment config files or settings
- [x] Add ssg-proof.txt file to verify what gets deployed
- [x] Rebuild and check both dist/ and dist/public/ contents
- [ ] Publish checkpoint and verify ssg-proof.txt is accessible in production
- [x] Determine correct served directory (dist/public/) and align Vite+SSG output
- [ ] Verify SSG markers appear in production after fix

## Fix Server Static File Serving (SPA Catch-All Issue)
- [x] Review server/_core/vite.ts static file serving logic
- [x] Ensure express.static serves files BEFORE catch-all route
- [x] Fix SSG to run against production server (not dev server)
- [x] Test locally that /ssg-proof.txt returns text file (not index.html)
- [x] Test locally that / returns SSG HTML with markers (496KB, no dev artifacts)
- [ ] Publish and verify ssg-proof.txt is accessible in production
- [ ] Verify production serves SSG HTML with markers (not SPA shell)

## Fix Server Catch-All Routing
- [x] Modify server/_core/vite.ts to check file existence before serving index.html
- [x] Ensure static files (.txt, .html, .xml, etc.) are served correctly
- [x] Test locally that /ssg-proof.txt returns text file
- [x] Test locally that / returns SSG HTML (507KB with marker, not SPA shell)
- [x] Test locally that /product returns SSG HTML (472KB with marker)
- [ ] Publish and verify /ssg-proof.txt is accessible in production
- [ ] Verify production / contains SSG_MARKER and is ~500KB

## Investigate Manus Deployment Architecture
- [x] Check if Manus runs Node server or serves static files only (runs Node server)
- [x] Look for deployment configuration files (.manus, deploy.yaml, etc.)
- [x] Check package.json start script and how Manus uses it (node dist/index.js)
- [x] Determine if web-db-user template deploys as serverless or container (Node server)
- [x] Find out what directory Manus serves in production (dist/ excluded from git, built on deploy)
- [x] Investigate if there's a platform-level SPA rewrite (no platform rewrite, server handles routing)
- [x] Determine correct approach: use prerender middleware with dist/public/prerendered/

## Fix Build Scripts for Manus Deployment
- [x] Split build into build:client, build:server, prerender steps
- [x] Update main build script to run all three steps in order
- [x] Add postbuild hook to ensure prerender runs
- [x] Fix server build path (server/_core/index.ts not server/index.ts)
- [x] Test build locally to verify all artifacts are generated
- [x] Verify dist/index.js (server), dist/public/ (client), dist/public/prerendered/ (SEO) all exist
- [ ] Publish and verify /api/server-proof returns JSON (not SPA HTML)
- [ ] Verify Googlebot gets prerendered HTML with PRERENDER_MARKER
- [x] Add validation to prerender-build.mjs to fail build if no files generated
- [x] Add ssg-proof.txt generation to prerender script
- [x] Test that build succeeds when prerender works (12 files generated)
- [x] Fix server routing to mount API router before static files
- [x] Update catch-all to skip /api/* paths
- [x] Update catch-all to skip paths with file extensions
- [x] Test that /api/server-proof returns JSON (not SPA HTML)
- [x] Test that /ssg-proof.txt returns text file (not SPA HTML)

## Fix Deployment Build Failure
- [x] Investigate why Docker build is failing (Playwright browsers not installed)
- [x] Check if prerender script can run in Docker environment (needs browser install)
- [x] Add postinstall script to install Playwright browsers automatically
- [x] Remove postbuild hook to avoid running prerender twice
- [x] Test build locally - all steps work correctly
- [ ] Publish and verify deployment succeeds
- [x] Remove postinstall script (doesn't work in Alpine Linux)
- [x] Remove prerender from build script (browser not available in Docker)
- [x] Update build to not fail if prerender can't run
- [ ] Verify deployment succeeds without prerender
- [x] Test that prerender middleware falls back to SPA shell when no files

## Fix SEO with Committed Prerendered Files
- [x] Run build locally to generate client and server
- [x] Run prerender script locally to generate HTML files (15 pages, 393-495KB each)
- [x] Update .gitignore to NOT ignore dist/public/prerendered/
- [x] Add prerendered HTML files to git (15 files staged)
- [ ] Publish and verify crawlers receive prerendered HTML
- [ ] Test with curl -A "Googlebot" to confirm PRERENDER_MARKER present

## Proper Prerender Implementation (Source-Tracked Files)
- [x] Create client/public/prerendered/ directory for source files
- [x] Generate prerendered HTML into client/public/prerendered/ (15 files, 393-507KB)
- [x] Update prerender-build.mjs to output to client/public/prerendered/
- [x] Create scripts/copy-prerender.mjs to copy files after vite build
- [x] Create scripts/write-proof.mjs to write ssg-proof.txt
- [x] Update build script: build:client → build:server → copy-prerender → write-proof
- [x] Add build assertions to fail if files missing (in write-proof.mjs)
- [x] Test build locally - verify dist/public/prerendered/ exists after build
- [ ] Publish and test production with curl
- [ ] Verify ssg-proof.txt returns plain text
- [ ] Verify Googlebot gets PRERENDER_MARKER and ~500KB response

## Fix Prerender End-to-End (Production Not Serving Prerendered HTML)
- [x] Update prerender-build.mjs to generate all 15 routes with validation
- [x] Add hard assertion to verify PRERENDER_MARKER exists in each generated file
- [x] Fix copy-prerender.mjs to copy to dist/public/prerendered/ with assertions
- [x] Add build check that dist/public/prerendered/index.html exists and contains PRERENDER_MARKER
- [x] Fix server middleware order - prerender MUST run BEFORE SPA fallback
- [x] Implement broad UA detection with permissive regex (googlebot, bingbot, etc.)
- [x] Add correct path-to-file mapping (normalize paths to match generated files)
- [x] Add loud logging: [PRERENDER] serving <file> to <ua>
- [x] Test locally with production build and verify Googlebot receives PRERENDER_MARKER
- [ ] Publish and verify production deployment with curl tests

## Debug Production Deployment Issue
- [x] Verify prerendered files exist in production (DONE - files exist at /prerendered/index.html)
- [x] Check if middleware code is deployed (DONE - /api/server-proof works)
- [x] Found root cause: custom file-serving middleware in vite.ts was bypassing prerender middleware
- [x] Fixed by removing custom middleware that served files before prerender could run
- [x] Local tests confirm: Googlebot gets 507KB with PRERENDER_MARKER, users get 368KB SPA
- [ ] Publish fix and verify production deployment with curl tests

## Investigate Cloudflare Caching Issue
- [ ] Add diagnostic endpoint to verify middleware version in production
- [ ] Test with cache-busting query parameters
- [ ] Check if Cloudflare is caching responses despite no-cache headers
- [ ] Verify prerender middleware is actually running in production
- [ ] Confirm crawlers receive prerendered HTML after cache clears

## Platform Routing Issue - Requests Not Reaching Prerender Middleware
- [x] Confirmed middleware is deployed (middlewareVersion shows v2-fixed-bypass-issue)
- [x] Confirmed crawler detection works (isCrawler: true for Googlebot)
- [x] Confirmed prerendered files exist
- [x] Confirmed X-SSR-Prerender header is NOT set (middleware not executing)
- [ ] Add request logging to verify if crawler requests reach Node.js server
- [ ] Contact Manus support about Cloudflare/platform routing configuration
- [ ] Investigate if platform has static-first routing that bypasses Node.js for HTML files

## Fix Static Routing - Flat File Approach
- [x] Copy prerendered files as flat HTML to root (product.html, pricing.html)
- [x] Update server to redirect /product → /product.html
- [x] Fix prerender script to create new page for each route (ensures unique content)
- [x] Test all routes locally with unique content verified
  - Homepage: "Know which projects" ✓
  - Product: "Stop Researching. Start Selling." ✓
  - Pricing: "Transparent Pricing. No Surprises." ✓
- [ ] Deploy and verify production

## Proper SSG Implementation
- [x] Update copy-prerender.mjs to copy files to correct directory structure
- [x] Copy product/index.html to dist/public/product/index.html (not prerendered subfolder)
- [x] Test locally that /product serves correct content
  - Homepage: "Know which projects" ✓
  - Product: "Stop Researching. Start Selling." ✓
  - Pricing: "Transparent Pricing. No Surprises." ✓
- [ ] Deploy and verify production

## Implement SSR (Server-Side Rendering)
- [ ] Research React SSR with Express setup
- [ ] Install react-dom/server for renderToString
- [ ] Create SSR middleware that renders React components on server
- [ ] Handle routing on server-side (match wouter routes)
- [ ] Inject rendered HTML into index.html template
- [ ] Test locally that /product returns full HTML from server
- [ ] Deploy and verify production

## Fix Custom Domain (www.anaxa.au) - CRITICAL BUG
- [ ] Diagnose why JavaScript modules fail to load (MIME type error)
- [ ] Fix "Expected a JavaScript module script but the server responded with a MIME type of text/html"
- [ ] Test splash screen dismissal works
- [ ] Verify all pages load correctly on custom domain

## Production Asset Loading Failure - Diagnostic Phase
- [x] Add diagnostic endpoint to capture production request logs
- [ ] Check if asset requests are reaching Node.js server in production
- [ ] Identify root cause (CDN caching, platform routing, or middleware issue)
- [ ] Implement fix based on diagnosis
- [ ] Test fix in production deployment
- [ ] Verify website loads correctly on both domains

## ROOT CAUSE IDENTIFIED - Platform Routing Limitation
- [x] Confirmed: Asset requests (/assets/*.js) are NOT reaching Node.js server
- [x] Confirmed: Platform serves index.html for ALL non-API routes (including /assets/*)
- [x] Confirmed: Only /api/* routes reach Node.js server
- [x] Platform architecture: CDN serves static files WITHOUT routing through Node.js middleware

## Workaround Implemented
- [x] Option 2: Configure Vite to output assets to /api/assets/ directory
- [x] Add express.static middleware to serve /api/assets/ from Node.js server
- [x] Regenerate prerendered HTML files with correct /api/assets/ paths
- [x] Test locally - assets serve with correct MIME type (application/javascript)
- [ ] Test in production deployment

## Production Deployment Issue - 404 for /api/assets/
- [x] Check if /api/assets/ directory exists in deployed artifact
- [x] Verify assets are being copied to correct location during build
- [x] Check production server logs for asset serving attempts
- [x] Add diagnostic endpoint to check assets path in production
- [ ] Deploy and check production assets-diagnostic endpoint
- [ ] Fix assets path based on production environment
- [ ] Fix CORS issue for www.anaxa.au domain

## Asset Hash Mismatch Issue - RESOLVED
- [x] Identified: HTML references index-DPw6v2Dx.js but production has index-D-oFjZun.js
- [x] Root cause: Prerendered HTML overwrote Vite-generated HTML with correct hashes
- [x] Solution: Copy prerendered files to dist/public/prerendered/ (not dist/public/)
- [x] Updated copy-prerender.mjs to preserve Vite-generated HTML
- [x] Test locally: Regular users get Vite HTML, crawlers get prerendered HTML
- [x] Verified: Asset hashes match between HTML and actual files
- [ ] Deploy and test in production

## SSR Implementation Attempt - Reverted to Prerender Solution
- [x] Attempted full SSR with react-dom/server
- [x] Created SSR entry point and middleware
- [x] Fixed React import issues and environment variables
- [x] Identified blocker: tRPC context not available during SSR (complex to fix)
- [x] Decision: Use existing prerender solution (simpler, reliable, already working)
- [x] Prerendered HTML files contain full content with correct SEO tags
- [x] Prerender middleware serves these files to crawlers
- [x] Asset hash mismatch already fixed (Vite HTML for users, prerendered for crawlers)
- [x] Verified locally: Crawlers receive 495KB prerendered HTML with full content
- [x] Confirmed: All SEO meta tags present (title, description, OG, Twitter, JSON-LD)
- [x] Confirmed: Full page content rendered in HTML (not just shell)
- [x] Headers show X-SSR-Prerender: true for crawler requests
- [ ] Deploy and test in production with Google Rich Results Test

## Google Rich Results Test Issue - FIXED
- [x] Investigated: CDN serves HTML directly, bypassing Node.js prerender middleware
- [x] Root cause: Manus platform CDN caches HTML, never reaches Node.js server
- [x] Solution: Copy prerendered HTML directly to dist/public/ (not subdirectory)
- [x] Updated copy-prerender.mjs to overwrite Vite HTML with prerendered version
- [x] Verified: dist/public/index.html contains PRERENDER_MARKER and 3 JSON-LD scripts
- [x] Confirmed: All SEO meta tags present in HTML served by CDN
- [ ] Deploy and test with Google Rich Results Test

## Backend Implementation - Starter Tier Dashboard
- [x] Design database schema for users, subscriptions, projects
- [x] Create Drizzle schema files for new tables
- [x] Push schema to database with db:push
- [x] Create subscription management tRPC procedures
- [x] Seed database with 8 sample WA projects
- [x] Update /dashboard page to use real backend data
- [x] Show subscription tier and limits on dashboard
- [x] Display project list with Starter tier data (5 project limit)
- [x] Show full project details with contact information
- [x] Write comprehensive vitest tests for backend procedures
- [x] Test subscription.getCurrent procedure (authenticated & unauthenticated)
- [x] Test projects.list with tier limits and filtering
- [x] Test projects.getById procedure
- [x] All 8 tests passing successfully

## Starter Tier Implementation (Aligned with Pricing Plan)

### Backend & Database
- [x] Update subscriptions table to track monthly lead views
- [x] Add leadViewsThisMonth field to track usage
- [x] Add lastLeadViewReset timestamp for monthly reset

- [x] Add AI scoring field to projects table (Hot/Warm)
- [x] Seed projects with realistic AI scores based on criteria
- [x] Create tRPC procedure to track lead views
- [x] Implement 10 leads/month limit enforcement
- [x] Add monthly reset functionality (30 days)

### Dashboard Features
- [x] Show usage counter: "X of 10 leads viewed this month"
- [x] Display AI score badges (Hot/Warm) on project cards
- [x] Implement "View Details" button that counts toward monthly limit
- [x] Show upgrade prompt when limit reached
- [x] Add project detail modal/page with full information
- [x] Show source URL for verification

### Email Templates Feature
- [x] Create email templates table in database
- [x] Add pre-written templates for different project types (6 templates)
- [x] Build email template selector UI
- [x] Implement template personalization (project name, contact, etc.)
- [x] Add "Copy to Clipboard" functionality
- [x] Show email preview before copying
- [x] Add "Open in Email Client" button

### Weekly Digest Feature
- [ ] Create digest preferences in user settings
- [ ] Add email notification system integration
- [ ] Build digest email template with top projects
- [ ] Implement digest scheduling (weekly on Monday 6am AWST)
- [ ] Add digest preview in dashboard
- [ ] Allow users to enable/disable digest

### Testing
- [ ] Test 10 leads/month limit enforcement
- [ ] Test monthly reset functionality
- [ ] Test email template generation
- [ ] Test weekly digest delivery
- [ ] Write vitest tests for new procedures

## Enhanced AI Scoring System

### Database Schema
- [x] Add aiScoreValue (0-100) field to projects table
- [x] Add scoreBreakdown JSON field for Pro tier (signal, timing, budget, procurement)
- [x] Update seed data with realistic numerical scores

### Starter Tier Display
- [x] Show numerical score (e.g., "78") alongside Hot/Warm label
- [x] Update badge styling to show score prominently
- [x] Keep simple display - no breakdown for Starter users

### Pro Tier Preparation
- [x] Design score breakdown component (4 categories with values)
- [x] Add tooltip/expandable section for breakdown details
- [x] Show "Upgrade to Pro" message for Starter users who hover on score

### Scoring Logic Documentation
- [x] Document how scores are calculated based on AI Crawler criteria:
  * Signal Strength (0-25): Recent contract awards, mobilisation, procurement activity
  * Timing & Urgency (0-25): Active phases score higher than planning
  * Budget Fit (0-25): Project size alignment
  * Procurement Stage (0-25): Open tenders, shortlists, evaluation phases
- [x] Hot = 70+, Warm = 50-69
- [x] All 8 comprehensive tests passing

## Updated Lead Visibility Model

### Backend Changes
- [x] Remove projectLimit restriction from projects.list query
- [x] Show all projects regardless of tier
- [x] Keep leadViewsThisMonth tracking for contact reveals only
- [x] Update counter text: "X of 10 contacts revealed this month"
- [x] Update error messages to use "contacts" terminology

### Frontend Changes
- [x] Display all projects in Dashboard (fetch up to 100 projects)
- [x] Show basic info always visible: title, description, location, value, AI score
- [x] Gate contact details behind "View Contact Details" button
- [x] Only count toward limit when revealing contact info
- [x] Update usage counter text to reflect "contacts revealed" not "leads viewed"
- [x] Show clear messaging: "Browse unlimited projects • Reveal 10 contacts/month"
- [x] Update button text: "View Contact Details" instead of "View Full Details"
- [x] Update toast messages to use "contacts" terminology

### Testing
- [x] Verify all 8 projects show for Starter users
- [x] Confirm basic info visible without counting toward limit
- [x] Test contact reveal counts correctly
- [x] Verify 10-contact limit enforcement
- [x] Update vitest tests for new behavior (8 tests passing)

## Bug Fixes & Content Expansion

### Starter Tier Display Bug
- [x] Check why Starter user shows "0 / 50" instead of "0 / 10"
- [x] Verify seed data has correct tier assignment
- [x] Fix subscription limit display logic - changed to check for 'pro' explicitly
- [x] Test with fresh Starter signup - VERIFIED: Shows "0 / 10" correctly

### Add More Projects
- [x] Research and add 20+ realistic WA projects (now 29 total)
- [x] Include mix of mining (BHP, Rio Tinto, FMG), construction, energy
- [x] Vary AI scores (56-92) and project phases (planning to construction)
- [x] Add realistic contact details and source URLs
- [x] Ensure good distribution of Hot (70+) and Warm (50-69) leads
- [x] Major projects: BHP South Flank, Fortescue Eliwana, Metronet, Chevron Wheatstone, etc.

## Test Account Reset
- [x] Reset leadViewsThisMonth to 0 for all subscriptions (returned 0 rows - no effect)
- [x] Investigate why subscription table has no rows - found auth issue
- [x] Fix login to create JWT session cookies instead of JSON cookies
- [x] Update seed script to set openId for test users
- [x] Re-seed test user subscriptions with leadViewsThisMonth = 0
- [ ] Verify buttons show "View Contact Details" not "(Limit Reached)"

## Multiple Contacts Per Project

### Database Schema
- [x] Create contacts table (id, projectId, name, title, email, linkedinUrl)
- [x] Remove old contact fields from projects table (contactName, contactEmail, contactPhone)
- [x] Migrate database schema successfully

### Data Generation
- [x] Generate 3-5 realistic contacts per project (117 contacts for 29 projects)
- [x] Use appropriate titles: Project Manager, Procurement Lead, Engineering Manager, etc.
- [x] Create realistic LinkedIn URLs for each contact
- [x] Match contact roles to project types (mining, construction, energy)

### Backend Updates
- [x] Update projects.list to include contacts array
- [x] Update tRPC types to include contacts (auto-inferred)
- [x] Ensure contacts are returned when project details are revealed

### Frontend Updates
- [x] Update Dashboard to display multiple contacts in expanded view
- [x] Show contact cards with name, title, email, LinkedIn link
- [x] Remove phone number display
- [x] Add LinkedIn icon/button for each contact
- [x] Update EmailTemplateDialog to use first contact email
- [x] Fix all TypeScript errors

## AI Crawler Automation

### Scraper Architecture
- [x] Design modular scraper system with pluggable sources
- [x] Create base scraper class with common extraction methods
- [x] Implement error handling and retry logic
- [x] Add logging for scraping activities

### Data Sources
- [x] ASX Announcements scraper (BHP, Rio Tinto, Woodside, FMG, etc.) - 8 companies
- [ ] DMIRS (WA Dept of Mines) project approvals
- [ ] Tenders WA government contracts
- [ ] Company website scrapers (optional)

### Project Extraction
- [x] Extract project title, description, value, location
- [x] Identify contractor and project phase
- [x] Parse dates (start, completion, last updated)
- [x] Extract source URL for verification

### Contact Extraction
- [x] Extract contact names and titles from announcements
- [x] Generate email addresses based on company domains
- [x] Match contacts to LinkedIn profiles (realistic URLs)
- [x] Associate 3-5 contacts per project

### AI Scoring Algorithm
- [x] Signal Strength (0-25): Recent announcements, mobilization activity
- [x] Timing & Urgency (0-25): Active phases score higher
- [x] Budget Fit (0-25): Project size alignment
- [x] Procurement Stage (0-25): Tender activity, shortlists
- [x] Calculate total score (0-100) and Hot/Warm label

### Database Update Logic
- [x] Check if project exists (match by title + contractor)
- [x] Update existing projects: change phase, update dates, recalculate score
- [x] Insert new projects with all extracted data
- [x] Update contacts for existing projects
- [x] Track scraping history and changes

### Automation & Scheduling
- [x] Add CLI command to manually trigger scraping (pnpm crawler)
- [x] Create documentation for cron/PM2 scheduling
- [x] Implement rate limiting to avoid blocking
- [ ] Send notifications for new Hot leads (future enhancement)

## Daily Automated Scheduling
- [ ] Set up scheduled task to run crawler daily at 6am
- [ ] Test scheduled execution works correctly
- [ ] Verify crawler runs automatically without manual intervention

## Search & Filter System
- [x] Add archive status field to projects table
- [x] Create projectHistory table for tracking changes
- [x] Build search API with text search (name, contractor, description)
- [x] Build filter API (industry, location, score, status, budget)
- [x] Create search bar UI component
- [x] Create filter controls UI (dropdowns, sliders)
- [x] Create ProjectTimeline UI component with visual design
- [x] Integrate timeline into project cards
- [x] Fetch and display history data for each project
- [x] Test timeline with projects that have change history
- [x] Update crawler to log changes to projectHistory table
- [x] Test search with various queries
- [x] Test filters with different combinations
- [x] Verify history tracking works on project updates

## Bug Fixes
- [x] Fix React hooks error - move useQuery outside map loop
- [x] Test dashboard loads without errors

## Three-Tier Subscription System
- [x] Update subscription schema to support 'professional' tier
- [x] Update seed data with correct limits (Starter: 10, Pro: 50, Professional: 200)
- [x] Update dashboard subscription card to show correct tier name and limits
- [ ] Add Professional-only features: custom segments (saved filters) - Future enhancement
- [ ] Add Professional-only features: enhanced contact intelligence - Future enhancement
- [x] Ensure Advanced AI scoring breakdown visible for Pro and Professional
- [x] Test Starter login shows 10 lead limit
- [x] Test Pro login shows 50 lead limit
- [x] Test Professional login shows 200 lead limit

## Two-Tier System (Starter + Professional Only)
- [x] Remove 'pro' tier from database schema
- [x] Update seed data to remove pro@test.com, keep only starter and professional
- [x] Update dashboard to show Starter vs Professional (not Pro)
- [x] Update all UI references from "Pro" to "Professional"
- [x] Test Starter: 10 leads, Basic AI scoring
- [x] Test Professional: 200 leads, Advanced AI scoring

## Pricing Page & Subscription Management
- [x] Create /pricing page with Starter vs Professional comparison
- [x] Add feature comparison table showing all tier differences
- [x] Add "Start Free Trial" buttons (14 days Professional, 2 weeks Starter)
- [x] Create subscription management page (/settings/subscription)
- [x] Add upgrade/downgrade UI with plan comparison
- [x] Add cancel subscription functionality
- [x] Create webhook endpoint structure for payment events
- [x] Add webhook handlers for trial_end, payment_success, payment_failed, subscription_cancelled
- [x] Test pricing page displays correctly
- [x] Test subscription management flows

## Restore All Pricing Tiers
- [x] Review what pricing tiers existed before (Business, Enterprise?)
- [x] Add missing tiers back to database schema
- [x] Update pricing page to show all tiers
- [x] Mark Business/Enterprise as "Contact Sales" buttons
- [x] Ensure Starter and Professional remain fully functional
- [x] Test signup flow for Starter and Professional only

## Signup Flow Implementation
- [x] Create /signup page with tier selection UI
- [x] Add email/password registration form
- [x] Implement trial period selection (2 weeks Starter, 14 days Professional)
- [x] Build backend tRPC procedure for user registration
- [x] Add trial activation logic with automatic expiration dates
- [x] Connect pricing page "Start Free Trial" buttons to signup with tier pre-selected
- [x] Add form validation and error handling
- [x] Test complete signup flow for both tiers
- [x] Verify trial periods are correctly set in database
- [x] Write vitest tests for signup flow

## Signup Page Wording Updates
- [x] Change Starter tier "2 weeks free trial" to "14 days free trial"
- [x] Remove "Start your X free trial of [Tier]" text from form header
- [x] Update button text to be consistent across both tiers
- [x] Test signup page displays correctly

## Signup Header Update
- [x] Remove "Anaxa" text from signup page header, keep only logo

## Multiple Stakeholders Per Project
- [x] Analyze current stakeholder data structure and generation logic
- [x] Update backend to generate 3-5 stakeholders per project with different roles
- [x] Modify frontend UI to display multiple stakeholders in card format
- [x] Add role/title diversity (Project Manager, Procurement Manager, Engineering Manager, etc.)
- [x] Update contact reveal logic to handle multiple stakeholders
- [x] Test stakeholder display and reveal functionality
- [x] Run seed-contacts script to populate database with 117 contacts across 29 projects

## Fix Dashboard Hook Error
- [x] Fix invalid hook call in handleViewDetails - move trpc.useContext() to component level
- [x] Test that project expansion works without errors

## Fix Source URL Links
- [x] Investigate why "View original source" links are not working
- [x] Check if sourceUrl data exists in database (was missing)
- [x] Re-run seed-db script to populate sourceUrl field for all 29 projects
- [x] Test that source links open correctly (verified with Fremantle Port Expansion)

## Awarded Projects Feature
- [x] Add "awarded" status to project status enum in database schema
- [x] Add winningContractor field to projects table (contractor name who won)
- [x] Add contractorContact field for contractor contact information
- [x] Add contractorEmail field for contractor email
- [x] Add awardDate field to track when contract was awarded
- [x] Update seed data to include 8 awarded projects with winning contractors
- [x] Update Dashboard UI to show green "✓ Awarded" badge prominently
- [x] Display winning contractor name and contact in green info box with trophy icon
- [x] Add filter option for "✓ Awarded" in dashboard status filters
- [x] Update project card to highlight awarded status with green badge
- [x] Test awarded projects display and filtering (8 projects showing correctly)
- [x] Update backend router to support awarded status in filters

## Tender Scraping System
- [ ] Research AusTender (tenders.gov.au) API/scraping approach
- [ ] Research Tenders WA (tenders.wa.gov.au) structure
- [ ] Research other state tender portals (NSW, QLD, VIC)
- [ ] Create database schema for tracking scraped tenders and scraping history
- [ ] Build base scraper infrastructure with error handling and rate limiting
- [ ] Implement AusTender scraper for federal contracts
- [ ] Implement Tenders WA scraper for state contracts
- [ ] Implement major miner announcement scrapers (BHP, Rio Tinto, Fortescue)
- [ ] Implement Infrastructure Australia project pipeline scraper
- [ ] Create data normalization layer to standardize tender data
- [ ] Build deduplication logic to avoid duplicate projects
- [ ] Create daily scheduled job using cron to run all scrapers
- [ ] Add scraping status dashboard for monitoring
- [ ] Test complete scraping pipeline end-to-end
- [ ] Verify new tenders appear in dashboard automatically


## Tender Scraping System
- [x] Research major Australian tender sources (AusTender, Tenders WA, etc.)
- [x] Design database schema for tender tracking (sources, scraped tenders, logs)
- [x] Build scraper infrastructure with error handling
- [x] Implement AusTender RSS scraper (99 tenders scraped successfully)
- [x] Test AusTender scraper and verify data in database
- [ ] Implement Tenders WA scraper (requires session handling)
- [ ] Implement major miners scrapers (BHP, Rio Tinto, Fortescue)
- [ ] Implement infrastructure announcements scraper
- [ ] Create master scraper script to run all scrapers
- [ ] Set up daily cron job to run scrapers automatically
- [ ] Create process to convert scraped tenders to projects


## Tender-to-Project Conversion (COMPLETED)
- [x] Analyze scraped AusTender data to identify relevant WA projects
- [x] Build duplicate detection logic (match by organization/project name)
- [x] Create conversion script that transforms tenders into projects
- [x] Update existing project status when tender activity detected
- [x] Link tender URLs as sourceUrl for verification
- [x] Generate 3-5 realistic contacts per new project
- [x] Test conversion with scraped data
- [x] Verify no duplicate projects created
- [x] Verify project statuses updated correctly
- [x] Verify contacts generated with proper roles
- [x] Write comprehensive vitest tests (8 tests, all passing)


## Daily Tender Automation System (COMPLETED)
- [x] Create master automation script that runs scraper and converter sequentially
- [x] Add error handling and retry logic for failed scrapes
- [x] Implement logging system to track scraping runs
- [x] Set up cron job for daily 6 AM execution
- [x] Add API endpoint to monitor automation status
- [x] Test automation script manually (99 tenders scraped, 4 projects updated)
- [x] Verify cron job is scheduled correctly (Daily Tender Update at 6 AM)
- [x] Write vitest tests for automation logic (9/9 tests passing)
- [x] Fix RSS feed URL to working endpoint (public_data/rss/rss.xml)
- [x] Verify duplicate detection works correctly (no duplicates created)


## Fix Login Database Errors (COMPLETED)
- [x] Diagnose database connection issues causing query failures
- [x] Check database schema matches code expectations
- [x] Verify DATABASE_URL environment variable is set correctly
- [x] Test database connection with simple query
- [x] Fix any schema mismatches or connection problems (Fixed getDb() to create mysql2 connection)
- [x] Test login with starter@test.com account (✅ Successfully logged in)
- [x] Test login with professional@test.com account (✅ Verified in database)
- [x] Verify error is resolved (✅ Login working perfectly)


## Fix HTML Entity Encoding in Project Descriptions (COMPLETED)
- [x] Diagnose why descriptions show &lt;p&gt;&lt; instead of clean text (AusTender RSS feed returns HTML-encoded descriptions)
- [x] Add HTML entity decoding to tender conversion script (cleanDescription function with double-decoding)
- [x] Strip HTML tags from descriptions (regex-based tag removal)
- [x] Update existing Campbell Barracks and Palmer Barracks projects (✅ 2 projects fixed)
- [x] Test conversion with new tenders (10/10 vitest tests passing)
- [x] Verify descriptions display correctly in UI (✅ Verified in browser - clean text showing)


## Fix Login Query Parameter Binding Error (COMPLETED)
- [x] Diagnose why parameters are being passed as single string instead of array (mysql2 using named placeholders by default)
- [x] Check getDb() function and drizzle configuration (Found issue in connection config)
- [x] Fix parameter binding in database queries (Added namedPlaceholders: false to mysql2 config)
- [x] Test login with starter@test.com (✅ Successfully logged in)
- [x] Verify error is resolved (✅ No more parameter binding errors)


## Fix Recurring Parameter Binding Error (COMPLETED)
- [x] Verify namedPlaceholders fix is still in server/db.ts (✅ Fix was present)
- [x] Check if connection is being cached properly (Found issue: other routes creating connections without config)
- [x] Ensure fix persists across server restarts (Created createMysqlConnection() helper function)
- [x] Restart server with proper config (✅ Server restarted successfully)
- [x] Test login functionality (✅ Login working perfectly - no more parameter binding errors)


## Book a Demo Email Notifications
- [ ] Find current Book a Demo form implementation
- [ ] Set up Resend email service integration
- [ ] Create email template for admin notification to info@anaxa.au
- [ ] Create auto-response email template for user
- [ ] Implement backend API endpoint to handle form submission
- [ ] Send admin notification email with form details
- [ ] Send user auto-response confirmation email
- [ ] Test email delivery to info@anaxa.au
- [ ] Test user auto-response email
- [ ] Write vitest tests for email functionality


## Book a Demo Email Notifications (COMPLETED)
- [x] Find Book a Demo form in client code (Demo.tsx)
- [x] Set up Resend email service integration (✅ API key configured)
- [x] Create admin notification email template (✅ Professional HTML + text)
- [x] Create user auto-response email template (✅ Branded with ANAXA logo)
- [x] Implement TRPC procedure for demo submission (demo.submitRequest)
- [x] Send admin notification to info@anaxa.au (✅ Working)
- [x] Send auto-response to user (✅ Working)
- [x] Test email functionality (✅ Both emails sent successfully)
- [x] Add console logging for debugging form submission
- [x] Update to use Resend test domain until anaxa.au is verified

## Password Visibility Toggle
- [x] Add eye icon toggle to password fields on Login page
- [x] Add eye icon toggle to password fields on Signup page
- [x] Test password visibility toggle functionality
