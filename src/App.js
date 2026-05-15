import { Routes, Route, Navigate } from "react-router-dom";
import LoginQurban from "./pages/Qurban/LoginQurban";
import ProtectedRoute from "./pages/Qurban/ProtectedRoute";
import DashboardQurban from "./pages/Qurban/DashboardQurban"; // Perbaiki 'Dashborad' jadi 'Dashboard'
import HomePage from "./pages/Qurban/HomePageQurban";
import TabelPenerimaQurban from "./pages/Qurban/TabelPenerimaQurban";
import ScanQRPage from "./pages/Qurban/ScanQRPage";
import FeedbackPage from './pages/Qurban/Feedbacks';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<LoginQurban />} />


      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRole="admin">
            <DashboardQurban />
          </ProtectedRoute>
        }
      />
      <Route path="/penerima" element={<TabelPenerimaQurban />} />
      <Route path="/feedback" element={<FeedbackPage />} />

      <Route
        path="/home"
        element={
          <ProtectedRoute allowedRole="user">
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/scan"
        element={<ScanQRPage idLocation="1" titleParams="Masjid Al-Azhar" />}
      />

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
