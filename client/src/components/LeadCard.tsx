import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Lead } from '@/data/sampleLeads';
import { Calendar, DollarSign, MapPin, TrendingUp } from 'lucide-react';

interface LeadCardProps {
  lead: Lead;
}

export default function LeadCard({ lead }: LeadCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge
                variant={lead.status === 'Hot' ? 'default' : 'secondary'}
                className={lead.status === 'Hot' ? 'bg-[#26D0C9] text-[#0F2A44] hover:bg-[#26D0C9]/90' : ''}
              >
                {lead.status}
              </Badge>
              <Badge variant="outline">{lead.sector}</Badge>
              <span className="text-xs text-muted-foreground ml-auto">Score: {lead.score}</span>
            </div>
            <CardTitle className="text-lg mb-1">{lead.projectName}</CardTitle>
            <CardDescription className="text-sm">{lead.company}</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Key Info Grid */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{lead.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <DollarSign className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{lead.budget}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground col-span-2">
            <Calendar className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{lead.timeline}</span>
          </div>
        </div>

        {/* Why Now */}
        <div className="rounded-lg bg-muted/50 p-3">
          <div className="flex items-start gap-2">
            <TrendingUp className="h-4 w-4 text-[#26D0C9] mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#26D0C9] mb-1">Why Now</p>
              <p className="text-sm text-foreground">{lead.whyNow}</p>
            </div>
          </div>
        </div>

        <Button variant="outline" className="w-full" size="sm">
          View Full Details
        </Button>
      </CardContent>
    </Card>
  );
}
