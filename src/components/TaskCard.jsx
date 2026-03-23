import { Link } from "react-router-dom";
import { CheckCircle, AlertTriangle, Clock } from "lucide-react";

export default function TaskCard({ task }) {
  const statusConfig = {
    pending: { color: "badge-warning", icon: Clock, text: "รอดำเนินการ" },
    doing: { color: "badge-info", icon: AlertTriangle, text: "กำลังทำ" },
    completed: { color: "badge-success", icon: CheckCircle, text: "เสร็จสิ้น" },
  };

  const priorityColor = {
    low: "text-gray-500",
    medium: "text-warning",
    high: "text-error font-bold",
  };

  const config = statusConfig[task.status] || statusConfig.pending;
  const StatusIcon = config.icon;

  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all border border-base-200">
      <div className="card-body p-5">
        <div className="flex justify-between items-start">
          <h2
            className={`card-title ${task.status === "completed" ? "line-through text-base-400" : ""}`}
          >
            {task.title}
          </h2>
          <div className={`badge ${config.color} gap-1 flex-shrink-0 ml-2`}>
            <StatusIcon size={14} />
            {config.text}
          </div>
        </div>
        <p className="text-base-500 text-sm line-clamp-2 mt-1">
          {task.description || "ไม่มีคำอธิบาย"}
        </p>
        <div className="card-actions justify-between items-center mt-4">
          <span className={`text-xs ${priorityColor[task.priority]}`}>
            ความสำคัญ: {task.priority.toUpperCase()}
          </span>
          <Link
            to={`/task/${task._id}`}
            className="btn btn-primary btn-sm btn-outline"
          >
            ดูรายละเอียด
          </Link>
        </div>
      </div>
    </div>
  );
}
