import { useState } from "react";
import { useTaskStore } from "../store/taskStore";
import { PlusCircle } from "lucide-react";

export default function AddTaskModal() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
  });
  const { createTask, loading } = useTaskStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return;
    const success = await createTask(formData);
    if (success) {
      setFormData({ title: "", description: "", priority: "medium" });
      document.getElementById("add_task_modal").close();
    }
  };

  return (
    <>
      <button
        className="btn btn-primary gap-2"
        onClick={() => document.getElementById("add_task_modal").showModal()}
      >
        <PlusCircle size={20} />
        เพิ่มงานใหม่
      </button>

      <dialog id="add_task_modal" className="modal">
        <div className="modal-box">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>
          <h3 className="font-bold text-lg mb-6 flex gap-2 items-center text-primary">
            <PlusCircle /> เพิ่มรายการงานใหม่
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">ชื่องาน</span>
              </label>
              <input
                type="text"
                placeholder="เช่น ทำสรุปวิชา Mobile"
                className="input input-bordered w-full"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">รายละเอียด</span>
              </label>
              <textarea
                placeholder="คำอธิบายเพิ่มเติม..."
                className="textarea textarea-bordered w-full h-24"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">ความสำคัญ</span>
              </label>
              <select
                className="select select-bordered w-full"
                value={formData.priority}
                onChange={(e) =>
                  setFormData({ ...formData, priority: e.target.value })
                }
              >
                <option value="low">ต่ำ (Low)</option>
                <option value="medium">ปานกลาง (Medium)</option>
                <option value="high">สูง (High)</option>
              </select>
            </div>

            <div className="modal-action">
              <button
                type="submit"
                className={`btn btn-primary ${loading ? "loading" : ""}`}
                disabled={loading}
              >
                บันทึกงาน
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
