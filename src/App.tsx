import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Batches from './pages/Batches';
import Students from './pages/Students';
import Courses from './pages/Courses';
import Questions from './pages/Questions';
import Tests from './pages/Tests';
import "./App.css";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<Signup />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="batches" element={<Batches />} />
          <Route path="students" element={<Students />} />
          <Route path="courses" element={<Courses />} />
          <Route path="questions" element={<Questions />} />
          <Route path="tests" element={<Tests />} />
        </Route>
      </Route>
    </Routes>
  );
}
