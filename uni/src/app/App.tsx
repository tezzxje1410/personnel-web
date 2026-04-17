import { useEffect, useState } from 'react';
import { Personnel, getInitialPersonnel } from './components/personnel-data';
import { Dashboard } from './components/Dashboard';
import { PersonnelList } from './components/PersonnelList';
import { PersonnelForm } from './components/PersonnelForm';
import { LayoutDashboard, Users, Building2, Menu, X } from 'lucide-react';
import { createPersonnel, deletePersonnel, getPersonnel, updatePersonnel } from './api/personnelApi';

type View = 'dashboard' | 'personnel';

export default function App() {
  const [personnel, setPersonnel] = useState<Personnel[]>([]);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [editingPerson, setEditingPerson] = useState<Personnel | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getPersonnel();
        setPersonnel(data);
      } catch (e) {
        // Fallback keeps the UI usable when backend isn't reachable.
        setError('Could not load personnel from backend. Showing local demo data.');
        setPersonnel(getInitialPersonnel());
      } finally {
        setLoading(false);
      }
    };

    run();
  }, []);

  const handleSavePerson = async (person: Personnel) => {
    setError(null);
    try {
      if (editingPerson) {
        const updated = await updatePersonnel(person.id, person);
        setPersonnel(prev =>
          prev
            .map(p => (p.id === updated.id ? updated : p))
            .sort((a, b) => a.lastName.localeCompare(b.lastName))
        );
      } else {
        const created = await createPersonnel(person);
        setPersonnel(prev =>
          [...prev, created].sort((a, b) => a.lastName.localeCompare(b.lastName))
        );
      }

      setShowForm(false);
      setEditingPerson(null);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to save personnel.');
    }
  };

  const handleDeletePerson = async (id: string) => {
    setError(null);
    try {
      await deletePersonnel(id);
      setPersonnel(prev => prev.filter(p => p.id !== id));
    } catch (e: any) {
      setError(e?.message ?? 'Failed to delete personnel.');
    }
  };

  const handleEditPerson = (person: Personnel) => {
    setEditingPerson(person);
    setShowForm(true);
  };

  const handleAddPerson = () => {
    setEditingPerson(null);
    setShowForm(true);
  };

  return (
    <div className="size-full flex bg-background overflow-hidden">
      {/* Sidebar */}
      <div
        className={`bg-card border-r-2 border-primary flex flex-col transition-all duration-300 ${
          sidebarOpen ? 'w-80' : 'w-0 md:w-20'
        }`}
      >
        <div className="p-6 border-b-2 border-primary flex items-center justify-between">
          {sidebarOpen && (
            <div>
              <h1 className="font-display text-3xl text-primary mb-1">UPIMS</h1>
              <p className="text-sm text-muted-foreground">University Personnel</p>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {sidebarOpen && (
          <nav className="flex-1 p-4">
            <div className="space-y-2">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  currentView === 'dashboard'
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <LayoutDashboard className="w-5 h-5" />
                <span className="font-medium">Dashboard</span>
              </button>

              <button
                onClick={() => setCurrentView('personnel')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  currentView === 'personnel'
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Users className="w-5 h-5" />
                <span className="font-medium">Personnel Directory</span>
              </button>
            </div>

            <div className="mt-8 p-4 bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="w-5 h-5 text-primary" />
                <h3 className="font-display text-lg">Quick Stats</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Personnel</span>
                  <span className="font-medium text-primary">{personnel.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active</span>
                  <span className="font-medium text-secondary">
                    {personnel.filter(p => p.status === 'Active').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Departments</span>
                  <span className="font-medium">
                    {new Set(personnel.map(p => p.department)).size}
                  </span>
                </div>
              </div>
            </div>
          </nav>
        )}

        <div className={`p-4 border-t border-border ${sidebarOpen ? '' : 'hidden'}`}>
          <div className="text-xs text-muted-foreground text-center">
            <div className="mb-1">University Personnel Information</div>
            <div>Management System v1.0</div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {error && (
          <div className="m-4 p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/30">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-muted-foreground">Loading...</div>
          </div>
        ) : (
          <>
            {currentView === 'dashboard' && <Dashboard personnel={personnel} />}
            {currentView === 'personnel' && (
              <PersonnelList
                personnel={personnel}
                onEdit={handleEditPerson}
                onDelete={handleDeletePerson}
                onAdd={handleAddPerson}
              />
            )}
          </>
        )}
      </div>

      {/* Form modal */}
      {showForm && (
        <PersonnelForm
          person={editingPerson}
          onSave={handleSavePerson}
          onCancel={() => {
            setShowForm(false);
            setEditingPerson(null);
          }}
        />
      )}
    </div>
  );
}