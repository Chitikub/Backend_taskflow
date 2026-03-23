import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useEffect } from "react";
import { useAuthStore } from "./store/authStore";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TaskDetail from "./pages/TaskDetail";

// คอมโพเนนต์ตรวจสอบสิทธิ์ (ถ้าไม่มี Token ให้กลับไปหน้า Login)
const ProtectedRoute = ({ children }) => {
  const { token } = useAuthStore();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// คอมโพเนนต์ป้องกันการเข้าหน้า Login ถ้าล็อกอินอยู่แล้ว
const RedirectIfLoggedIn = ({ children }) => {
  const { token } = useAuthStore();
  if (token) {
    return <Navigate to="/" replace />;
  }
  return children;
};

function App() {
  const { fetchMe, token } = useAuthStore();

  useEffect(() => {
    if (token) {
      fetchMe(); // โหลดข้อมูล User เมื่อเปิดแอป
    }
  }, [token]);

  return (
    // กำหนด theme ของ DaisyUI ที่นี่
    <div data-theme="cupcake" className="min-h-screen">
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route
            path="/login"
            element={
              <RedirectIfLoggedIn>
                <Login />
              </RedirectIfLoggedIn>
            }
          />
          <Route
            path="/register"
            element={
              <RedirectIfLoggedIn>
                <Register />
              </RedirectIfLoggedIn>
            }
          />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/task/:id"
            element={
              <ProtectedRoute>
                <TaskDetail />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
