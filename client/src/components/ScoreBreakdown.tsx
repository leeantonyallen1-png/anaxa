import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface ScoreBreakdownProps {
  scoreValue: number;
  scoreLabel: 'hot' | 'warm';
  breakdown: {
    signal: number;
    timing: number;
    budget: number;
    procurement: number;
  };
  isProTier: boolean;
}

export function ScoreBreakdown({ scoreValue, scoreLabel, breakdown, isProTier }: ScoreBreakdownProps) {
  if (!isProTier) {
    // Starter tier: Show simple score with upgrade prompt
    return (
      <Card className="bg-muted/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">AI Score Breakdown</CardTitle>
            <Badge variant="outline" className="text-xs">Professional Feature</Badge>
          </div>
          <CardDescription>
            Upgrade to Professional to see detailed scoring breakdown
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <div className={`text-5xl font-bold mb-2 ${scoreLabel === 'hot' ? 'text-red-500' : 'text-orange-500'}`}>
              {scoreValue}
            </div>
            <p className="text-sm text-muted-foreground capitalize mb-4">
              {scoreLabel} Lead
            </p>
            <p className="text-xs text-muted-foreground">
              See how this score is calculated with signal strength, timing, budget fit, and procurement stage analysis
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Pro tier: Show detailed breakdown
  const categories = [
    {
      name: 'Signal Strength',
      value: breakdown.signal,
      max: 25,
      description: 'Recent contract awards, mobilisation announcements, and procurement activity',
    },
    {
      name: 'Timing & Urgency',
      value: breakdown.timing,
      max: 25,
      description: 'Project phase and timeline - active phases score higher than planning',
    },
    {
      name: 'Budget Fit',
      value: breakdown.budget,
      max: 25,
      description: 'Project size and capex alignment with typical deal size',
    },
    {
      name: 'Procurement Stage',
      value: breakdown.procurement,
      max: 25,
      description: 'Open tenders, contractor shortlists, or evaluation phases',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">AI Score Breakdown</CardTitle>
          <div className={`text-3xl font-bold ${scoreLabel === 'hot' ? 'text-red-500' : 'text-orange-500'}`}>
            {scoreValue}
          </div>
        </div>
        <CardDescription>
          Based on ANAXA's AI analysis of 1000+ data sources
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {categories.map((category) => (
          <div key={category.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{category.name}</span>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <Info className="w-3 h-3 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <p className="text-xs">{category.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <span className="text-sm font-bold">
                {category.value}/{category.max}
              </span>
            </div>
            <Progress value={(category.value / category.max) * 100} className="h-2" />
          </div>
        ))}
        
        <div className="pt-4 border-t">
          <p className="text-xs text-muted-foreground">
            <strong>How it works:</strong> Our AI continuously monitors ASX announcements, DMIRS approvals, 
            tender notices, LinkedIn hiring signals, and 1000+ other sources to score each opportunity. 
            Scores update daily as new information becomes available.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
