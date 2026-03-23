import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { LogOut, User, ListChecks } from "lucide-react";

export default function Navbar() {
  const { authUser, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="navbar bg-base-100 shadow-lg px-4 sm:px-8">
      <div className="flex-1">
        <Link
          to="/"
          className="btn btn-ghost text-xl text-primary font-bold flex gap-2"
        >
          <ListChecks />
          SE NPRU TaskFlow
        </Link>
      </div>
      <div className="flex-none gap-2">
        {authUser && (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar placeholder"
            >
              <div className="bg-neutral text-neutral-content rounded-full w-10">
                <span className="text-xl">
                  {authUser.username.substring(0, 1).toUpperCase()}
                </span>
              </div>
            </div>
            <ul
              tabIndex={0}
              className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52"
            >
              <li className="menu-title">สวัสดี, {authUser.username}</li>
              <li>
                <Link to="/">
                  <ListChecks size={16} /> รายการงาน
                </Link>
              </li>
              <li>
                <button onClick={handleLogout} className="text-error">
                  <LogOut size={16} /> ออกจากระบบ
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
