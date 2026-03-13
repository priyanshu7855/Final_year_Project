import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import ReportLostItem from './pages/ReportLostItem';
import FoundItemsSearch from './pages/FoundItemsSearch';
import ClaimTracking from './pages/ClaimTracking';
import MyLostItems from './pages/MyLostItems';
import AdminDashboard from './pages/AdminDashboard';
import AddFoundItem from './pages/AddFoundItem';
import ClaimsManagement from './pages/ClaimsManagement';

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh'
      }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/found-items" replace />;
  }

  return children;
};

// Public Route Component (redirect if already logged in)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh'
      }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? '/admin/dashboard' : '/found-items'} replace />;
  }

  return children;
};

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh'
    }}>
      {isAuthenticated && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Passenger Routes */}
        <Route path="/report-lost" element={
          <ProtectedRoute>
            <ReportLostItem />
          </ProtectedRoute>
        } />
        <Route path="/found-items" element={
          <ProtectedRoute>
            <FoundItemsSearch />
          </ProtectedRoute>
        } />
        <Route path="/my-claims" element={
          <ProtectedRoute>
            <ClaimTracking />
          </ProtectedRoute>
        } />
        <Route path="/my-lost-items" element={
          <ProtectedRoute>
            <MyLostItems />
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute adminOnly>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/add-found-item" element={
          <ProtectedRoute adminOnly>
            <AddFoundItem />
          </ProtectedRoute>
        } />
        <Route path="/admin/claims" element={
          <ProtectedRoute adminOnly>
            <ClaimsManagement />
          </ProtectedRoute>
        } />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
