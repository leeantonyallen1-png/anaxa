import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { APP_LOGO } from '@/const';
import { Bell, ChevronDown, LogOut, Search, Settings, User } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import SEO from '@/components/SEO';
import { trpc } from '@/lib/trpc';
import { Badge } from '@/components/ui/badge';
import { Building2, MapPin, DollarSign, Mail, Phone, Calendar, Flame, TrendingUp, ExternalLink, Send, Award } from 'lucide-react';
import { toast } from 'sonner';
import { EmailTemplateDialog } from '@/components/EmailTemplateDialog';
import { ScoreBreakdown } from '@/components/ScoreBreakdown';
import { SearchFilters, type FilterValues } from '@/components/SearchFilters';
import { ProjectTimeline } from '@/components/ProjectTimeline';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [expandedProjects, setExpandedProjects] = useState<Set<number>>(new Set());
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [selectedProjectForEmail, setSelectedProjectForEmail] = useState<{ id: number; title: string } | null>(null);
  const [filters, setFilters] = useState<FilterValues>({});
  const [historyCache, setHistoryCache] = useState<Record<number, any[]>>({});
  
  // Get subscription
  const { data: subscription, refetch: refetchSubscription } = trpc.subscription.getCurrent.useQuery();
  
  // Get projects with filters
  const { data: projectsData, isLoading: projectsLoading } = trpc.projects.list.useQuery({
    limit: 100,
    offset: 0,
    ...filters,
  });

  // Get tRPC utils for manual queries
  const utils = trpc.useUtils();

  // Track lead view mutation
  const trackLeadView = trpc.subscription.trackLeadView.useMutation({
    onSuccess: (data) => {
      if (data.limitReached) {
        toast.error(data.message || 'Lead limit reached');
      } else {
        toast.success(`Lead viewed. ${data.viewsRemaining} views remaining this month.`);
        refetchSubscription();
      }
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to track lead view');
    },
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      setLocation('/login');
    }
  }, [loading, isAuthenticated, setLocation]);

  const handleLogout = async () => {
    try {
      await logout();
      setLocation('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <SEO
        title="Dashboard - Anaxa"
        description="Access your project intelligence and leads"
      />
      
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <nav className="container flex h-16 items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-xl font-bold text-primary hover:opacity-90 transition-opacity">
            <img src={APP_LOGO} alt="ANAXA" className="h-12 w-auto" />
          </Link>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <span className="hidden md:inline">{user.name || user.email}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{user.name || 'User'}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 container py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {subscription?.tier === 'professional' ? 'Professional' : 'Starter'} User!</h1>
          <p className="text-muted-foreground">
            Here are your latest project intelligence leads
          </p>
        </div>

        {/* Subscription Info */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Your Subscription</CardTitle>
                <CardDescription>Current plan and access limits</CardDescription>
              </div>
              <Badge variant="default" className="capitalize">
                {subscription?.tier || 'starter'} Plan
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Contacts Revealed This Month</p>
              <p className="text-3xl font-bold">
                {subscription?.leadViewsThisMonth || 0} / {subscription?.projectLimit || 10}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Browse unlimited • Reveal {subscription?.projectLimit || 10} contacts/month
              </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <p className="text-3xl font-bold capitalize">{subscription?.status || 'active'}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Subscription is active
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Projects</p>
                <p className="text-3xl font-bold">{projectsData?.total || 0}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Across WA mining, construction & energy
                </p>
              </div>
            </div>
            {subscription?.tier !== 'professional' && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Starter Plan:</strong> Browse all projects and reveal up to 10 contacts per month. Includes basic AI scoring and email templates. <Link href="/pricing" className="underline font-medium">Upgrade to Professional</Link> for 200 contacts/month, detailed score breakdowns, and advanced analytics.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Projects Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Available Projects</h2>
            <p className="text-sm text-muted-foreground">
              Showing {projectsData?.projects.length || 0} of {projectsData?.total || 0} projects • {subscription?.leadViewsThisMonth || 0}/{subscription?.projectLimit || 10} contacts revealed
            </p>
          </div>

          {/* Search and Filters */}
          <SearchFilters
            onFilterChange={setFilters}
            initialFilters={filters}
          />

          {projectsLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading projects...</p>
            </div>
          ) : projectsData?.projects.length === 0 ? (
            <Card className="p-12 text-center">
              <CardContent>
                <Building2 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No projects available</h3>
                <p className="text-muted-foreground mb-6">
                  Check back later for new opportunities in WA mining, construction and energy sectors.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {projectsData?.projects.map((project) => {
                const formatCurrency = (value: number | null) => {
                  if (!value) return 'N/A';
                  return new Intl.NumberFormat('en-AU', {
                    style: 'currency',
                    currency: 'AUD',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  }).format(value);
                };

                const formatDate = (date: Date | null) => {
                  if (!date) return 'N/A';
                  return new Date(date).toLocaleDateString('en-AU', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  });
                };

                const isExpanded = expandedProjects.has(project.id);
                const canViewMore = subscription && subscription.leadViewsThisMonth < subscription.projectLimit;
                
                // Get cached history
                const projectHistory = historyCache[project.id] || [];

                const handleViewDetails = async () => {
                if (!isExpanded && !canViewMore) {
                  toast.error(`You've reached your ${subscription?.projectLimit || 10} contacts/month limit. Upgrade to reveal more contacts.`);
                    return;
                  }

                  if (!isExpanded) {
                    // Track the lead view
                    await trackLeadView.mutateAsync({ projectId: project.id });
                    
                    // Fetch history when expanding
                    if (!historyCache[project.id]) {
                      try {
                        const history = await utils.client.projects.getHistory.query({ projectId: project.id });
                        setHistoryCache(prev => ({ ...prev, [project.id]: history }));
                      } catch (error) {
                        console.error('Failed to fetch history:', error);
                      }
                    }
                  }

                  setExpandedProjects(prev => {
                    const newSet = new Set(prev);
                    if (newSet.has(project.id)) {
                      newSet.delete(project.id);
                    } else {
                      newSet.add(project.id);
                    }
                    return newSet;
                  });
                };

                return (
                  <Card key={project.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <CardTitle className="text-xl">{project.title}</CardTitle>
                            <div className="flex items-center gap-2">
                              {project.aiScore === 'hot' ? (
                                <Badge className="bg-red-500 hover:bg-red-600 gap-1 text-base font-bold">
                                  <Flame className="w-4 h-4" />
                                  {project.aiScoreValue}
                                </Badge>
                              ) : (
                                <Badge variant="secondary" className="gap-1 text-base font-bold">
                                  <TrendingUp className="w-4 h-4" />
                                  {project.aiScoreValue}
                                </Badge>
                              )}
                              <span className="text-xs text-muted-foreground capitalize">
                                {project.aiScore} Lead
                              </span>
                            </div>
                          </div>
                          <CardDescription className="text-base">
                            {project.description}
                          </CardDescription>
                        </div>
                        <Badge 
                          variant={project.status === 'awarded' ? 'default' : 'outline'} 
                          className={`capitalize whitespace-nowrap ${
                            project.status === 'awarded' ? 'bg-green-600 hover:bg-green-700' : ''
                          }`}
                        >
                          {project.status === 'awarded' ? '✓ Awarded' : project.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Industry</p>
                            <p className="text-sm font-medium capitalize">{project.industry}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Location</p>
                            <p className="text-sm font-medium">{project.location}, {project.state}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Est. Value</p>
                            <p className="text-sm font-medium">{formatCurrency(project.estimatedValue)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Last Updated</p>
                            <p className="text-sm font-medium">{formatDate(project.lastUpdated)}</p>
                          </div>
                        </div>
                      </div>

                      {/* Winning Contractor Info for Awarded Projects */}
                      {project.status === 'awarded' && project.winningContractor && (
                        <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
                          <div className="flex items-start gap-3">
                            <Award className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-green-900 dark:text-green-100 mb-1">
                                Contract Awarded to: {project.winningContractor}
                              </p>
                              {project.contractorContact && (
                                <p className="text-xs text-green-700 dark:text-green-300">
                                  Contact: {project.contractorContact}
                                  {project.contractorEmail && (
                                    <> • <a href={`mailto:${project.contractorEmail}`} className="underline hover:text-green-900 dark:hover:text-green-100">{project.contractorEmail}</a></>
                                  )}
                                </p>
                              )}
                              {project.awardDate && (
                                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                                  Awarded: {formatDate(project.awardDate)}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {isExpanded && (
                        <>
                          {/* Project Timeline */}
                          {projectHistory && projectHistory.length > 0 && (
                            <div className="mb-4">
                              <ProjectTimeline
                                history={projectHistory}
                                createdAt={project.createdAt}
                              />
                            </div>
                          )}
                          
                          {/* AI Score Breakdown */}
                          <div className="mb-4">
                            <ScoreBreakdown
                              scoreValue={project.aiScoreValue}
                              scoreLabel={project.aiScore}
                              breakdown={project.scoreBreakdown ? JSON.parse(project.scoreBreakdown) : { signal: 0, timing: 0, budget: 0, procurement: 0 }}
                              isProTier={subscription?.tier === 'professional'}
                            />
                          </div>

                          {project.contractor && (
                            <div className="border-t pt-4 mb-4">
                              <p className="text-sm font-medium mb-3">Contractor: {project.contractor}</p>
                              
                              {project.contacts && project.contacts.length > 0 && (
                                <div className="space-y-3">
                                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Key Contacts ({project.contacts.length})</p>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {project.contacts.map((contact) => (
                                      <div key={contact.id} className="border rounded-lg p-3 hover:bg-accent/50 transition-colors">
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                          <div className="flex items-center gap-2 min-w-0">
                                            <User className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                                            <div className="min-w-0">
                                              <p className="text-sm font-medium truncate">{contact.name}</p>
                                              <p className="text-xs text-muted-foreground truncate">{contact.title}</p>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="flex items-center gap-3 mt-2">
                                          <a 
                                            href={`mailto:${contact.email}`} 
                                            className="flex items-center gap-1 text-xs hover:underline text-primary"
                                            title={contact.email}
                                          >
                                            <Mail className="w-3 h-3" />
                                            <span className="truncate">Email</span>
                                          </a>
                                          {contact.linkedinUrl && (
                                            <a 
                                              href={contact.linkedinUrl} 
                                              target="_blank" 
                                              rel="noopener noreferrer"
                                              className="flex items-center gap-1 text-xs hover:underline text-primary"
                                            >
                                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                                              </svg>
                                              <span>LinkedIn</span>
                                            </a>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                          {project.sourceUrl && (
                            <div className="border-t pt-4 mb-4">
                              <p className="text-sm font-medium mb-2">Source Verification</p>
                              <a
                                href={project.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                              >
                                <ExternalLink className="w-4 h-4" />
                                View original source
                              </a>
                            </div>
                          )}
                        </>
                      )}

                      <div className="border-t pt-4 space-y-2">
                        <Button
                          onClick={handleViewDetails}
                          variant={isExpanded ? "outline" : "default"}
                          className="w-full"
                          disabled={trackLeadView.isPending}
                        >
                          {trackLeadView.isPending ? (
                            'Loading...'
                          ) : isExpanded ? (
                            'Hide Details'
                          ) : (
                            `View Contact Details ${!canViewMore ? '(Limit Reached)' : ''}`
                          )}
                        </Button>
                        {isExpanded && (
                          <Button
                            onClick={() => {
                              setSelectedProjectForEmail({ id: project.id, title: project.title });
                              setEmailDialogOpen(true);
                            }}
                            variant="outline"
                            className="w-full"
                          >
                            <Send className="w-4 h-4 mr-2" />
                            Use Email Template
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Email Template Dialog */}
      {selectedProjectForEmail && (
        <EmailTemplateDialog
          open={emailDialogOpen}
          onOpenChange={setEmailDialogOpen}
          projectId={selectedProjectForEmail.id}
          projectTitle={selectedProjectForEmail.title}
          project={selectedProjectForEmail}
        />
      )}
    </div>
  );
}
