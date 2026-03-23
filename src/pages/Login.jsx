import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate, Link } from "react-router-dom";
import { LogIn } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login({ email, password });
    if (success) navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200 px-4">
      <form
        onSubmit={handleSubmit}
        className="card bg-base-100 shadow-xl w-full max-w-md border border-base-200"
      >
        <div className="card-body">
          <h2 className="card-title text-2xl font-bold mb-6 text-center text-primary flex gap-2 justify-center">
            <LogIn /> เข้าสู่ระบบ TaskFlow
          </h2>

          {error && (
            <div className="alert alert-error text-sm mb-4">{error}</div>
          )}

          <div className="form-control">
            <label className="label">
              <span className="label-text">อีเมล</span>
            </label>
            <input
              className="input input-bordered"
              type="email"
              placeholder="example@gmail.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-control mt-2">
            <label className="label">
              <span className="label-text">รหัสผ่าน</span>
            </label>
            <input
              className="input input-bordered"
              type="password"
              placeholder="******"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-control mt-6">
            <button
              className={`btn btn-primary ${loading ? "loading" : ""}`}
              disabled={loading}
            >
              Login
            </button>
          </div>

          <p className="mt-4 text-sm text-center">
            ยังไม่มีบัญชี?{" "}
            <Link to="/register" className="link link-primary">
              สมัครสมาชิกใหม่
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
