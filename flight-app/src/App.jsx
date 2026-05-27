import { useState, useEffect, useCallback } from 'react';
import { flightApi } from './api/flightApi';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AddFlight from './components/AddFlight';
import Search from './components/Search';
import DeleteModal from './components/DeleteModal';
import ToastContainer from './components/Toast';
import { showToast } from './components/toastStore';

export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchFlights = useCallback(async () => {
    setLoading(true);
    try {
      const data = await flightApi.getAll();
      setFlights(data);
      setIsOnline(true);
    } catch {
      setIsOnline(false);
      showToast('Failed to connect to backend. Is it running on port 8085?', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      const online = await flightApi.checkHealth();
      setIsOnline(online);
      if (online) {
        fetchFlights();
      } else {
        setLoading(false);
        showToast('Backend is offline. Start your Spring Boot server on port 8085.', 'error');
      }
    };
    init();
  }, [fetchFlights]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await flightApi.deleteByCode(deleteTarget.code);
      showToast(`${deleteTarget.code} has been deleted.`, 'success');
      setDeleteTarget(null);
      fetchFlights();
    } catch (err) {
      showToast(err.message || 'Failed to delete flight', 'error');
    }
  };

  const handleFlightAdded = () => {
    fetchFlights();
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <Dashboard
            flights={flights}
            loading={loading}
            onRefresh={fetchFlights}
            onDelete={(flight) => setDeleteTarget(flight)}
            onNavigateToAdd={() => setActiveSection('add-flight')}
          />
        );
      case 'add-flight':
        return <AddFlight onFlightAdded={handleFlightAdded} />;
      case 'search':
        return <Search />;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="app-layout">
        <Sidebar
          activeSection={activeSection}
          onNavigate={setActiveSection}
          isOnline={isOnline}
        />
        <main className="main-content">
          {renderSection()}
        </main>
      </div>

      <ToastContainer />

      {deleteTarget && (
        <DeleteModal
          flight={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </>
  );
}
