import { useEffect } from "react";
import { useTaskStore } from "../store/taskStore";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import AddTaskModal from "../components/AddTaskModal";
import { Frown } from "lucide-react";

export default function Dashboard() {
  const { tasks, fetchTasks, loading, error } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex justify-between items-center mb-8 bg-base-100 p-4 rounded-xl shadow border border-base-200">
          <div>
            <h1 className="text-3xl font-bold">รายการงานของคุณ</h1>
            <p className="text-base-500 mt-1">
              คุณมีทั้งหมด {tasks.length} รายการ
            </p>
          </div>
          <AddTaskModal />
        </div>

        {error && <div className="alert alert-error mb-6">{error}</div>}

        {loading && tasks.length === 0 ? (
          <div className="flex justify-center p-12">
            <span className="loading loading-dots loading-lg text-primary"></span>
          </div>
        ) : tasks.length === 0 ? (
          <div className="card bg-base-100 shadow-lg text-center p-10 flex items-center border border-base-200">
            <Frown size={60} className="text-base-400 mb-4" />
            <h3 className="text-xl font-semibold">ยังไม่มีรายการงาน</h3>
            <p className="text-base-500 mt-1">
              ลองกดปุ่มด้านบนเพื่อเพิ่มงานแรกของคุณ!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
