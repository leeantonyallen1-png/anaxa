/**
 * Base scraper class with common extraction and scoring methods
 */
export class BaseScraper {
  constructor(name) {
    this.name = name;
    this.projects = [];
  }

  log(message) {
    console.log(`[${this.name}] ${message}`);
  }

  error(message, err) {
    console.error(`[${this.name}] ERROR: ${message}`, err);
  }

  /**
   * Calculate AI score based on project signals
   * @param {Object} signals - Scoring signals
   * @returns {Object} - {score: number, label: 'hot'|'warm', breakdown: {...}}
   */
  calculateScore(signals) {
    const {
      recentActivity = 0,      // 0-25: Recent announcements, mobilization
      projectPhase = 0,         // 0-25: Active phases score higher
      budgetSize = 0,           // 0-25: Larger projects score higher
      procurementStage = 0,     // 0-25: Tender activity, shortlists
    } = signals;

    const score = Math.min(100, recentActivity + projectPhase + budgetSize + procurementStage);
    const label = score >= 70 ? 'hot' : 'warm';

    return {
      score,
      label,
      breakdown: {
        signal: recentActivity,
        timing: projectPhase,
        budget: budgetSize,
        procurement: procurementStage,
      },
    };
  }

  /**
   * Score based on project phase
   */
  scoreProjectPhase(status) {
    const phaseScores = {
      'operational': 10,
      'planning': 15,
      'approved': 20,
      'construction': 25,
    };
    return phaseScores[status] || 15;
  }

  /**
   * Score based on project value
   */
  scoreBudgetSize(value) {
    if (!value) return 10;
    if (value > 1000000000) return 25; // $1B+
    if (value > 500000000) return 20;  // $500M+
    if (value > 100000000) return 15;  // $100M+
    return 10;
  }

  /**
   * Score based on recent activity (days since last update)
   */
  scoreRecentActivity(daysSinceUpdate) {
    if (daysSinceUpdate <= 7) return 25;
    if (daysSinceUpdate <= 30) return 20;
    if (daysSinceUpdate <= 90) return 15;
    if (daysSinceUpdate <= 180) return 10;
    return 5;
  }

  /**
   * Score procurement stage based on keywords
   */
  scoreProcurementStage(description, status) {
    const keywords = {
      high: ['tender', 'shortlist', 'evaluation', 'award', 'contract'],
      medium: ['procurement', 'rfp', 'eoi', 'expression of interest'],
      low: ['planning', 'feasibility', 'study'],
    };

    const text = (description || '').toLowerCase();
    
    if (keywords.high.some(kw => text.includes(kw))) return 25;
    if (keywords.medium.some(kw => text.includes(kw))) return 18;
    if (keywords.low.some(kw => text.includes(kw))) return 10;
    
    // Default based on status
    return status === 'construction' ? 20 : 12;
  }

  /**
   * Generate realistic contact for a project
   */
  generateContact(projectTitle, contractor, role, index = 0) {
    const firstNames = ['Sarah', 'Michael', 'James', 'Emma', 'David', 'Lisa', 'Andrew', 'Rachel', 'Tom', 'Jennifer'];
    const lastNames = ['Mitchell', 'Chen', 'Wong', 'Thompson', 'Roberts', 'Davis', 'Anderson', 'Green', 'Johnson', 'Lee'];
    
    const firstName = firstNames[(index * 3) % firstNames.length];
    const lastName = lastNames[(index * 7) % lastNames.length];
    const name = `${firstName} ${lastName}`;
    
    const domain = (contractor || 'company').toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '') + '.com.au';
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`;
    const linkedinUrl = `https://www.linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}-${Math.floor(Math.random() * 9999)}`;
    
    return {
      name,
      title: role,
      email,
      linkedinUrl,
    };
  }

  /**
   * Generate 3-5 contacts for a project based on industry
   */
  generateContacts(project) {
    const roles = {
      mining: ['Project Manager', 'Procurement Manager', 'Mining Operations Manager', 'Engineering Manager'],
      construction: ['Project Director', 'Procurement Lead', 'Construction Manager', 'Commercial Manager'],
      energy: ['Project Manager', 'Procurement Manager', 'Operations Manager', 'Engineering Lead'],
    };

    const projectRoles = roles[project.industry] || roles.construction;
    const numContacts = 3 + Math.floor(Math.random() * 2); // 3-4 contacts
    
    return projectRoles.slice(0, numContacts).map((role, index) => 
      this.generateContact(project.title, project.contractor, role, index)
    );
  }

  /**
   * Normalize project data
   */
  normalizeProject(rawProject) {
    return {
      title: rawProject.title?.trim() || 'Untitled Project',
      description: rawProject.description?.trim() || null,
      industry: rawProject.industry || 'construction',
      location: rawProject.location?.trim() || 'Western Australia',
      state: rawProject.state || 'WA',
      status: rawProject.status || 'planning',
      estimatedValue: rawProject.estimatedValue || null,
      contractor: rawProject.contractor?.trim() || null,
      sourceUrl: rawProject.sourceUrl || null,
      startDate: rawProject.startDate || null,
      completionDate: rawProject.completionDate || null,
      lastUpdated: new Date(),
    };
  }

  /**
   * Abstract method - must be implemented by subclasses
   */
  async scrape() {
    throw new Error('scrape() must be implemented by subclass');
  }
}
