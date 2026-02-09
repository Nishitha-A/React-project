import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import ShowTiming from './pages/ShowTiming';
import BookingConfirmation from './pages/BookingConfirmation';
import SeatSelection from './pages/SeatSelection';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/booking/:movieId/:cinemaId" element={<ShowTiming />} />
        <Route path="/booking/success/:movieId/:cinemaId/:date/:time" element={<BookingConfirmation />} />
        <Route path="/booking/:movieId/:cinemaId/:date/:time" element={<SeatSelection />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
