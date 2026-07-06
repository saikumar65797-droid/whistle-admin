import { Routes, Route } from 'react-router-dom';
import BusinessType from './pages/BusinessType/BusinessType.jsx';
import BusinessInfo from './pages/BusinessInfo/BusinessInfo.jsx';
import BusinessLocation from './pages/BusinessLocation/BusinessLocation.jsx';
import QueueConfiguration from './pages/QueueConfiguration/QueueConfiguration.jsx';
import VisualIdentity from './pages/VisualIdentity/VisualIdentity.jsx';
import Confirmation from './pages/Confirmation/Confirmation.jsx';
import DashboardHome from './pages/dashboard/DashboardHome.jsx';
import LiveQueue from './pages/liveQueue/LiveQueue.jsx';
import Reports from './pages/reports/Reports.jsx';
import Settings from './pages/settings/Settings.jsx';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<BusinessType />} />
      <Route path="/info" element={<BusinessInfo />} />
      <Route path="/location" element={<BusinessLocation />} />
      <Route path="/queue" element={<QueueConfiguration />} />
      <Route path="/identity" element={<VisualIdentity />} />
      <Route path="/confirmation" element={<Confirmation />} />
      <Route path="/dashboard" element={<DashboardHome />} />
      <Route path="/dashboard/live-queue" element={<LiveQueue />} />
      <Route path="/dashboard/reports" element={<Reports />} />
      <Route path="/dashboard/settings" element={<Settings />} />
      <Route path="*" element={<BusinessType />} />
    </Routes>
  );
}

export default App;
