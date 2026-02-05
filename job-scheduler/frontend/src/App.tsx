import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import JobsDashboard from './pages/JobsDashboard';
import CreateJob from './pages/CreateJob';
import JobDetail from './pages/JobDetail';
import { Button } from './components/ui/button';
import { PlusCircle, LayoutDashboard } from 'lucide-react';

type View = 'dashboard' | 'create' | 'detail';

interface FilterState {
  status: string;
  priority: string;
}

function AppContent() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedJobId, setSelectedJobId] = useState<bigint | null>(null);
  const [filterState, setFilterState] = useState<FilterState>({ status: 'all', priority: 'all' });

  const handleViewJob = (jobId: bigint) => {
    setSelectedJobId(jobId);
    setCurrentView('detail');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
    setSelectedJobId(null);
  };

  const handleCreateJob = () => {
    setCurrentView('create');
  };

  const handleJobCreated = () => {
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-chart-1 to-chart-5 flex items-center justify-center">
                <LayoutDashboard className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Job Scheduler</h1>
                <p className="text-sm text-muted-foreground">Automation Dashboard</p>
              </div>
            </div>
            <nav className="flex items-center gap-2">
              <Button
                variant={currentView === 'dashboard' ? 'default' : 'ghost'}
                onClick={handleBackToDashboard}
                className="gap-2"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Button>
              <Button
                variant={currentView === 'create' ? 'default' : 'outline'}
                onClick={handleCreateJob}
                className="gap-2"
              >
                <PlusCircle className="h-4 w-4" />
                Create Job
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {currentView === 'dashboard' && (
          <JobsDashboard
            onViewJob={handleViewJob}
            filterState={filterState}
            onFilterChange={setFilterState}
          />
        )}
        {currentView === 'create' && <CreateJob onJobCreated={handleJobCreated} />}
        {currentView === 'detail' && selectedJobId !== null && (
          <JobDetail jobId={selectedJobId} onBack={handleBackToDashboard} />
        )}
      </main>

      <footer className="border-t border-border bg-card mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            © 2026. Built with ❤️ using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-chart-1 hover:underline font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
