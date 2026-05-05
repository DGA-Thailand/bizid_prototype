
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useAppStore } from "./lib/store";

import { WelcomeLogin } from "./pages/WelcomeLogin";
import { RoleSelection } from "./pages/RoleSelection";
import { PersonalDashboard } from "./pages/PersonalDashboard";
import { AddBusiness } from "./pages/AddBusiness";
import { BusinessDashboard } from "./pages/BusinessDashboard";
import { LicenseApplication } from "./pages/LicenseApplication";

// Auth Guard Component
function RequireAuth({ children }: { children: JSX.Element }) {
  const { user } = useAppStore();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/business-dashboard" replace />} />
      <Route path="/login" element={<WelcomeLogin />} />
      <Route 
        path="/role-selection" 
        element={
          <RequireAuth>
            <RoleSelection />
          </RequireAuth>
        } 
      />
      <Route 
        path="/personal-dashboard" 
        element={
          <RequireAuth>
            <PersonalDashboard />
          </RequireAuth>
        } 
      />
      <Route 
        path="/add-business" 
        element={
          <RequireAuth>
            <AddBusiness />
          </RequireAuth>
        } 
      />
      <Route 
        path="/business-dashboard" 
        element={
          <RequireAuth>
            <BusinessDashboard />
          </RequireAuth>
        } 
      />
      <Route 
        path="/license-application" 
        element={
          <RequireAuth>
            <LicenseApplication />
          </RequireAuth>
        } 
      />
    </Routes>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}

export default App;
