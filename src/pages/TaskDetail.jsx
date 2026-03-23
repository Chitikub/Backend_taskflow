import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTaskStore } from "../store/taskStore";
import Navbar from "../components/Navbar";
import {
  ArrowLeft,
  Edit,
  Trash2,
  CalendarDays,
  BarChart3,
  Tag,
} from "lucide-react";

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTask, fetchTaskById, updateTask, deleteTask, loading, error } =
    useTaskStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "",
    priority: "",
  });

  useEffect(() => {
    fetchTaskById(id);
  }, [id]);

  useEffect(() => {
    if (currentTask) {
      setFormData({
        title: currentTask.title,
        description: currentTask.description || "",
        status: currentTask.status,
        priority: currentTask.priority,
      });
    }
  }, [currentTask]);

  const handleDelete = async () => {
    if (!window.confirm("คุณแน่ใจหรือไม่ที่จะลบงานนี้? ไม่สามารถกู้คืนได้"))
      return;
    const success = await deleteTask(id);
    if (success) navigate("/");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const success = await updateTask(id, formData);
    if (success) setIsEditing(false);
  };

  const priorityColor = {
    low: "text-gray-500",
    medium: "text-warning",
    high: "text-error font-bold",
  };

  if (loading && !currentTask)
    return (
      <div className="flex justify-center p-12">
        <span className="loading loading-dots loading-lg text-primary"></span>
      </div>
    );
  if (error)
    return (
      <div className="max-w-2xl mx-auto p-4 alert alert-error mt-10">
        <Link to="/" className="btn btn-sm">
          <ArrowLeft size={16} />
        </Link>{" "}
        {error}
      </div>
    );
  if (!currentTask) return null;

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8">
        <Link to="/" className="btn btn-ghost gap-2 mb-6">
          <ArrowLeft size={18} /> กลับหน้าหลัก
        </Link>

        <form
          onSubmit={handleUpdate}
          className="card bg-base-100 shadow-2xl p-6 md:p-8 border border-base-200"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6 pb-6 border-b border-base-200">
            {isEditing ? (
              <input
                className="input input-bordered input-lg w-full max-w-lg font-bold"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            ) : (
              <h1 className="text-3xl font-extrabold flex-1">
                {currentTask.title}
              </h1>
            )}

            <div className="flex flex-wrap gap-2 flex-shrink-0">
              {isEditing ? (
                <>
                  <button
                    type="submit"
                    className="btn btn-success btn-sm"
                    disabled={loading}
                  >
                    บันทึก
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setIsEditing(false)}
                  >
                    ยกเลิก
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-neutral btn-sm gap-2"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit size={16} /> แก้ไข
                  </button>
                  <button
                    type="button"
                    className="btn btn-error btn-sm gap-2 btn-outline"
                    onClick={handleDelete}
                  >
                    <Trash2 size={16} /> ลบ
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
            <div className="space-y-6">
              <div className="form-control h-full">
                <label className="label font-semibold text-gray-500">
                  รายละเอียด
                </label>
                {isEditing ? (
                  <textarea
                    className="textarea textarea-bordered h-40"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                ) : (
                  <div className="bg-base-200 p-4 rounded-lg min-h-40 whitespace-pre-line text-base-700">
                    {currentTask.description || "ไม่มีคำอธิบายสำหรับงานนี้"}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4 bg-base-200/50 p-5 rounded-xl border border-base-200">
              <h3 className="font-bold text-lg mb-3">ข้อมูลประกอบ</h3>

              <div className="flex items-center gap-3">
                <div className="badge badge-lg badge-ghost p-1.5">
                  <Tag size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">สถานะ</p>
                  {isEditing ? (
                    <select
                      className="select select-sm select-bordered mt-1 w-full"
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({ ...formData, status: e.target.value })
                      }
                    >
                      <option value="pending">รอดำเนินการ</option>
                      <option value="doing">กำลังทำ</option>
                      <option value="completed">เสร็จสิ้น</option>
                    </select>
                  ) : (
                    <p
                      className={`font-medium badge badge-outline ${currentTask.status === "completed" ? "badge-success" : ""}`}
                    >
                      {currentTask.status.toUpperCase()}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <div className="badge badge-lg badge-ghost p-1.5">
                  <BarChart3 size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">ความสำคัญ</p>
                  {isEditing ? (
                    <select
                      className="select select-sm select-bordered mt-1 w-full"
                      value={formData.priority}
                      onChange={(e) =>
                        setFormData({ ...formData, priority: e.target.value })
                      }
                    >
                      <option value="low">ต่ำ</option>
                      <option value="medium">ปานกลาง</option>
                      <option value="high">สูง</option>
                    </select>
                  ) : (
                    <p
                      className={`font-medium ${priorityColor[currentTask.priority]}`}
                    >
                      {currentTask.priority.toUpperCase()}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4 border-t border-base-200 pt-4">
                <div className="badge badge-lg badge-ghost p-1.5">
                  <CalendarDays size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">สร้างเมื่อ</p>
                  <p className="font-medium">
                    {new Date(currentTask.createdAt).toLocaleDateString(
                      "th-TH",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
