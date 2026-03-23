import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate, Link } from "react-router-dom";
import { UserPlus } from "lucide-react";

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const { register, loading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await register(formData);
    if (success) {
      alert("สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ");
      navigate("/login");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200 px-4">
      <form
        onSubmit={handleSubmit}
        className="card bg-base-100 shadow-xl w-full max-w-md border border-base-200"
      >
        <div className="card-body">
          <h2 className="card-title text-2xl font-bold mb-6 text-center text-primary flex gap-2 justify-center">
            <UserPlus /> สมัครสมาชิก
          </h2>

          {error && (
            <div className="alert alert-error text-sm mb-4">{error}</div>
          )}

          <div className="form-control">
            <label className="label">
              <span className="label-text">ชื่อผู้ใช้</span>
            </label>
            <input
              className="input input-bordered"
              type="text"
              placeholder="Username"
              required
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
          </div>

          <div className="form-control mt-2">
            <label className="label">
              <span className="label-text">อีเมล</span>
            </label>
            <input
              className="input input-bordered"
              type="email"
              placeholder="email@npru.ac.th"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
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
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>

          <div className="form-control mt-6">
            <button
              className={`btn btn-primary ${loading ? "loading" : ""}`}
              disabled={loading}
            >
              สร้างบัญชีผู้ใช้
            </button>
          </div>

          <p className="mt-4 text-sm text-center">
            มีบัญชีอยู่แล้ว?{" "}
            <Link to="/login" className="link link-primary">
              เข้าสู่ระบบที่นี่
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
