import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Events from './pages/Events';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes with Navbar and Footer */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="events" element={<Events />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/student" element={<Login type="student" />} />
        <Route path="/faculty" element={<Login type="faculty" />} />
        <Route path="/admin" element={<Login type="admin" />} />

        <Route path="/stusign" element={<Signup type="student" />} />
        <Route path="/facsign" element={<Signup type="faculty" />} />
        <Route path="/adsign" element={<Signup type="admin" />} />
        <Route path="/register" element={<Signup type="student" />} />

        {/* Dashboard Routes */}
        <Route path="/studash" element={<StudentDashboard />} />
        <Route path="/facdash" element={<FacultyDashboard />} />
        <Route path="/admdash" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
