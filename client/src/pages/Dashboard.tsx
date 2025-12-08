import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { APP_LOGO } from '@/const';
import { Bell, ChevronDown, LogOut, Search, Settings, User } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import { useEffect } from 'react';
import SEO from '@/components/SEO';
import { trpc } from '@/lib/trpc';
import { Badge } from '@/components/ui/badge';
import { Building2, MapPin, DollarSign, Mail, Phone, Calendar } from 'lucide-react';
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
  
  // Get subscription
  const { data: subscription } = trpc.subscription.getCurrent.useQuery();
  
  // Get projects
  const { data: projectsData, isLoading: projectsLoading } = trpc.projects.list.useQuery({
    limit: 10,
    offset: 0,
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
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name || 'there'}!</h1>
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
                <p className="text-sm text-muted-foreground mb-1">Project Access</p>
                <p className="text-3xl font-bold">
                  {projectsData?.projects.length || 0} / {projectsData?.limit || 0}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Projects available in your tier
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
            {subscription?.tier === 'starter' && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Starter Plan:</strong> You can access up to 5 projects. <Link href="/pricing" className="underline font-medium">Upgrade to Pro</Link> for access to 50+ projects with full contact details and advanced filtering.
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
              Showing {projectsData?.projects.length || 0} projects
            </p>
          </div>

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

                return (
                  <Card key={project.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                          <CardDescription className="text-base">
                            {project.description}
                          </CardDescription>
                        </div>
                        <Badge variant="outline" className="ml-4 capitalize">
                          {project.status}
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

                      {project.contractor && (
                        <div className="border-t pt-4">
                          <p className="text-sm font-medium mb-2">Contractor: {project.contractor}</p>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {project.contactName && (
                              <div className="flex items-center gap-2 text-sm">
                                <User className="w-4 h-4 text-muted-foreground" />
                                <span>{project.contactName}</span>
                              </div>
                            )}
                            {project.contactEmail && (
                              <div className="flex items-center gap-2 text-sm">
                                <Mail className="w-4 h-4 text-muted-foreground" />
                                <a href={`mailto:${project.contactEmail}`} className="hover:underline">
                                  {project.contactEmail}
                                </a>
                              </div>
                            )}
                            {project.contactPhone && (
                              <div className="flex items-center gap-2 text-sm">
                                <Phone className="w-4 h-4 text-muted-foreground" />
                                <a href={`tel:${project.contactPhone}`} className="hover:underline">
                                  {project.contactPhone}
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
