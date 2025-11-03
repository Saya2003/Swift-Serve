// src/pages/PredictionsDashboard.tsx

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  TrendingUp, 
  Clock, 
  AlertCircle, 
  CheckCircle2,
  XCircle,
  Loader2,
  RefreshCw,
  BarChart3
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Prediction {
  id: string;
  prediction_type: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  confidence_score: number;
  affected_category: string;
  related_ticket_ids: string[];
  pattern_data: any;
  status: string;
  predicted_at: string;
}

interface DashboardStats {
  predictions: {
    total: number;
    by_severity: {
      high: number;
      medium: number;
      low: number;
    };
    by_type: {
      [key: string]: number;
    };
  };
  tickets_last_7_days: {
    total: number;
    open: number;
    in_progress: number;
    closed: number;
    high_priority: number;
  };
}

const PredictionsDashboard: React.FC = () => {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  useEffect(() => {
    fetchPredictions();
    fetchStats();
  }, []);

  const fetchPredictions = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/predictions');
      if (!response.ok) throw new Error('Failed to fetch predictions');
      const data = await response.json();
      setPredictions(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/predictions/stats/dashboard');
      if (!response.ok) throw new Error('Failed to fetch stats');
      const data = await response.json();
      setStats(data);
    } catch (e) {
      console.error('Error fetching stats:', e);
    }
  };

  const runAnalysis = async () => {
    try {
      setIsAnalyzing(true);
      const response = await fetch('/api/predictions/analyze', { method: 'POST' });
      if (!response.ok) throw new Error('Analysis failed');
      const data = await response.json();
      
      // Refresh predictions
      await fetchPredictions();
      await fetchStats();
      
      alert(`Analysis complete! Found ${data.predictions_found} predictions.`);
    } catch (e) {
      alert('Failed to run analysis: ' + (e instanceof Error ? e.message : 'Unknown error'));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const updatePredictionStatus = async (id: string, status: string) => {
    try {
      const response = await fetch(`/api/predictions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (!response.ok) throw new Error('Failed to update prediction');
      await fetchPredictions();
      await fetchStats();
    } catch (e) {
      alert('Failed to update prediction');
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'medium': return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case 'low': return <AlertCircle className="h-5 w-5 text-blue-600" />;
      default: return <AlertCircle className="h-5 w-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-500 bg-red-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      case 'low': return 'border-blue-500 bg-blue-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'recurring_issue': return '🔄';
      case 'spike_detected': return '📈';
      case 'sla_risk': return '⏰';
      case 'category_trend': return '📊';
      case 'anomaly_detected': return '🔍';
      default: return '📌';
    }
  };

  const filteredPredictions = filterSeverity === 'all' 
    ? predictions 
    : predictions.filter(p => p.severity === filterSeverity);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 pt-24">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Predictive Insights</h1>
            <p className="text-lg text-muted-foreground">
              AI-powered predictions to prevent issues before they escalate
            </p>
          </div>
          <Button 
            onClick={runAnalysis} 
            disabled={isAnalyzing}
            className="bg-gradient-to-r from-blue-600 to-purple-600"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" />
                Run Analysis
              </>
            )}
          </Button>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Predictions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.predictions.total}</div>
              </CardContent>
            </Card>

            <Card className="border-red-200 bg-red-50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-red-900">
                  High Severity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-600">
                  {stats.predictions.by_severity.high}
                </div>
              </CardContent>
            </Card>

            <Card className="border-yellow-200 bg-yellow-50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-yellow-900">
                  Medium Severity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-600">
                  {stats.predictions.by_severity.medium}
                </div>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-green-50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-green-900">
                  Tickets (7 days)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">
                  {stats.tickets_last_7_days.total}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stats.tickets_last_7_days.open} open, {stats.tickets_last_7_days.high_priority} high priority
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={filterSeverity === 'all' ? 'default' : 'outline'}
            onClick={() => setFilterSeverity('all')}
            size="sm"
          >
            All
          </Button>
          <Button
            variant={filterSeverity === 'high' ? 'destructive' : 'outline'}
            onClick={() => setFilterSeverity('high')}
            size="sm"
          >
            High
          </Button>
          <Button
            variant={filterSeverity === 'medium' ? 'default' : 'outline'}
            onClick={() => setFilterSeverity('medium')}
            size="sm"
            className={filterSeverity === 'medium' ? 'bg-yellow-600' : ''}
          >
            Medium
          </Button>
          <Button
            variant={filterSeverity === 'low' ? 'default' : 'outline'}
            onClick={() => setFilterSeverity('low')}
            size="sm"
            className={filterSeverity === 'low' ? 'bg-blue-600' : ''}
          >
            Low
          </Button>
        </div>

        {/* Predictions List */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {filteredPredictions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BarChart3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-lg text-muted-foreground mb-4">
                No predictions found. Run an analysis to detect potential issues.
              </p>
              <Button onClick={runAnalysis} disabled={isAnalyzing}>
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Run First Analysis
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredPredictions.map(prediction => (
              <Card 
                key={prediction.id}
                className={cn(
                  'border-l-4',
                  getSeverityColor(prediction.severity)
                )}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className="mt-1">
                        {getSeverityIcon(prediction.severity)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{getTypeIcon(prediction.prediction_type)}</span>
                          <CardTitle className="text-xl">{prediction.title}</CardTitle>
                        </div>
                        <CardDescription className="text-base mt-2">
                          {prediction.description}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 ml-4">
                      <Badge variant={prediction.severity === 'high' ? 'destructive' : 'secondary'}>
                        {prediction.severity.toUpperCase()}
                      </Badge>
                      <Badge variant="outline">
                        {(prediction.confidence_score * 100).toFixed(0)}% confident
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>📂 {prediction.affected_category || 'All'}</span>
                      <span>🎫 {prediction.related_ticket_ids?.length || 0} tickets</span>
                      <span>
                        <Clock className="inline h-4 w-4 mr-1" />
                        {new Date(prediction.predicted_at).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updatePredictionStatus(prediction.id, 'resolved')}
                        className="text-green-600 hover:text-green-700"
                      >
                        <CheckCircle2 className="h-4 w-4 mr-1" />
                        Resolve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updatePredictionStatus(prediction.id, 'dismissed')}
                        className="text-gray-600 hover:text-gray-700"
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Dismiss
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictionsDashboard;