import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TimelineEvent {
  id: number;
  changeType: 'created' | 'status_change' | 'score_change' | 'phase_change' | 'updated';
  description: string | null;
  changedAt: Date;
  oldValue?: string | null;
  newValue?: string | null;
}

interface ProjectTimelineProps {
  history: TimelineEvent[];
  createdAt: Date;
  className?: string;
}

export function ProjectTimeline({ history, createdAt, className }: ProjectTimelineProps) {
  // Combine creation event with history
  const allEvents = [
    {
      id: 0,
      changeType: 'created' as const,
      description: 'Project discovered',
      changedAt: createdAt,
    },
    ...history,
  ].sort((a, b) => new Date(b.changedAt).getTime() - new Date(a.changedAt).getTime());

  const getEventIcon = (type: TimelineEvent['changeType']) => {
    switch (type) {
      case 'created':
        return <Sparkles className="h-4 w-4" />;
      case 'score_change':
        return <TrendingUp className="h-4 w-4" />;
      case 'phase_change':
      case 'status_change':
        return <ArrowRight className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getEventColor = (type: TimelineEvent['changeType']) => {
    switch (type) {
      case 'created':
        return 'bg-blue-500';
      case 'score_change':
        return 'bg-green-500';
      case 'phase_change':
      case 'status_change':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-AU', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (allEvents.length === 0) {
    return null;
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Project Timeline
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {allEvents.map((event, index) => {
            const isLast = index === allEvents.length - 1;
            
            return (
              <div key={event.id} className="relative flex gap-4">
                {/* Timeline line */}
                {!isLast && (
                  <div className="absolute left-[15px] top-8 bottom-0 w-0.5 bg-border" />
                )}
                
                {/* Event icon */}
                <div
                  className={cn(
                    'relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-white',
                    getEventColor(event.changeType)
                  )}
                >
                  {getEventIcon(event.changeType)}
                </div>
                
                {/* Event content */}
                <div className="flex-1 pb-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{event.description || 'Project updated'}</p>
                      
                      {/* Show old → new values if available */}
                      {event.oldValue && event.newValue && (
                        <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="outline" className="font-mono">
                            {typeof event.oldValue === 'string' 
                              ? event.oldValue 
                              : JSON.parse(event.oldValue).status || JSON.parse(event.oldValue).score}
                          </Badge>
                          <ArrowRight className="h-3 w-3" />
                          <Badge variant="outline" className="font-mono">
                            {typeof event.newValue === 'string'
                              ? event.newValue
                              : JSON.parse(event.newValue).status || JSON.parse(event.newValue).score}
                          </Badge>
                        </div>
                      )}
                    </div>
                    
                    {/* Timestamp */}
                    <div className="text-right text-xs text-muted-foreground whitespace-nowrap">
                      <div>{formatDate(event.changedAt)}</div>
                      <div>{formatTime(event.changedAt)}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Summary */}
        {allEvents.length > 1 && (
          <div className="mt-4 pt-4 border-t">
            <p className="text-xs text-muted-foreground">
              {allEvents.length - 1} {allEvents.length - 1 === 1 ? 'update' : 'updates'} since discovery
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
