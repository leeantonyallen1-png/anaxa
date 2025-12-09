import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Filter, X } from 'lucide-react';
import { useState } from 'react';

export interface FilterValues {
  search?: string;
  industry?: 'mining' | 'construction' | 'energy';
  status?: 'planning' | 'approved' | 'awarded' | 'construction' | 'operational';
  minScore?: number;
  maxScore?: number;
  minBudget?: number;
  maxBudget?: number;
  archived?: 'active' | 'archived' | 'all';
}

interface SearchFiltersProps {
  onFilterChange: (filters: FilterValues) => void;
  initialFilters?: FilterValues;
}

export function SearchFilters({ onFilterChange, initialFilters = {} }: SearchFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<FilterValues>(initialFilters);

  const handleSearchChange = (value: string) => {
    const newFilters = { ...filters, search: value || undefined };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleFilterChange = (key: keyof FilterValues, value: any) => {
    const newFilters = { ...filters, [key]: value || undefined };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleScoreRangeChange = (values: number[]) => {
    const newFilters = {
      ...filters,
      minScore: values[0],
      maxScore: values[1],
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const emptyFilters: FilterValues = {};
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };

  const hasActiveFilters = Object.keys(filters).length > 0;

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search projects, contractors, descriptions..."
            value={filters.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          variant={isExpanded ? 'default' : 'outline'}
          onClick={() => setIsExpanded(!isExpanded)}
          className="gap-2"
        >
          <Filter className="h-4 w-4" />
          Filters
          {hasActiveFilters && !isExpanded && (
            <span className="ml-1 px-1.5 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
              {Object.keys(filters).length}
            </span>
          )}
        </Button>
        {hasActiveFilters && (
          <Button variant="ghost" onClick={clearFilters} className="gap-2">
            <X className="h-4 w-4" />
            Clear
          </Button>
        )}
      </div>

      {/* Advanced Filters */}
      {isExpanded && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Advanced Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Industry Filter */}
              <div className="space-y-2">
                <Label>Industry</Label>
                <Select
                  value={filters.industry || 'all'}
                  onValueChange={(value) =>
                    handleFilterChange('industry', value === 'all' ? undefined : value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Industries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Industries</SelectItem>
                    <SelectItem value="mining">Mining</SelectItem>
                    <SelectItem value="construction">Construction</SelectItem>
                    <SelectItem value="energy">Energy</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Status Filter */}
              <div className="space-y-2">
                <Label>Project Status</Label>
                <Select
                  value={filters.status || 'all'}
                  onValueChange={(value) =>
                    handleFilterChange('status', value === 'all' ? undefined : value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="planning">Planning</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="awarded">✓ Awarded</SelectItem>
                    <SelectItem value="construction">Construction</SelectItem>
                    <SelectItem value="operational">Operational</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Archive Filter */}
              <div className="space-y-2">
                <Label>Show</Label>
                <Select
                  value={filters.archived || 'active'}
                  onValueChange={(value) => handleFilterChange('archived', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Active Projects" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active Projects</SelectItem>
                    <SelectItem value="archived">Archived Projects</SelectItem>
                    <SelectItem value="all">All Projects</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* AI Score Range */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>AI Score Range</Label>
                <span className="text-sm text-muted-foreground">
                  {filters.minScore || 0} - {filters.maxScore || 100}
                </span>
              </div>
              <Slider
                min={0}
                max={100}
                step={5}
                value={[filters.minScore || 0, filters.maxScore || 100]}
                onValueChange={handleScoreRangeChange}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Warm (50+)</span>
                <span>Hot (70+)</span>
              </div>
            </div>

            {/* Budget Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Min Budget (AUD)</Label>
                <Select
                  value={filters.minBudget?.toString() || 'any'}
                  onValueChange={(value) =>
                    handleFilterChange('minBudget', value === 'any' ? undefined : parseInt(value))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="1000000">$1M+</SelectItem>
                    <SelectItem value="10000000">$10M+</SelectItem>
                    <SelectItem value="50000000">$50M+</SelectItem>
                    <SelectItem value="100000000">$100M+</SelectItem>
                    <SelectItem value="500000000">$500M+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Max Budget (AUD)</Label>
                <Select
                  value={filters.maxBudget?.toString() || 'any'}
                  onValueChange={(value) =>
                    handleFilterChange('maxBudget', value === 'any' ? undefined : parseInt(value))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any</SelectItem>
                    <SelectItem value="10000000">Up to $10M</SelectItem>
                    <SelectItem value="50000000">Up to $50M</SelectItem>
                    <SelectItem value="100000000">Up to $100M</SelectItem>
                    <SelectItem value="500000000">Up to $500M</SelectItem>
                    <SelectItem value="1000000000">Up to $1B</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
