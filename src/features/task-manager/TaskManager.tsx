import { useRef, useState } from "react";
import {
  Plus,
  Check,
  Pencil,
  Trash2,
  Target,
  GripVertical,
  ChevronUp,
  ChevronDown,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useAppStore } from "../../stores/useAppStore";
import type { Task } from "../../stores/useAppStore";
import { useI18n } from "../../locales/i18n";
import { localDay } from "../../utils/storage";
export default function TaskManager() {
  const { b, t } = useI18n();
  const tasks = useAppStore((s) => s.tasks);
  const add = useAppStore((s) => s.addTask),
    edit = useAppStore((s) => s.editTask),
    remove = useAppStore((s) => s.deleteTask),
    toggle = useAppStore((s) => s.toggleTask),
    reorder = useAppStore((s) => s.reorderTask),
    assign = useAppStore((s) => s.assignTask),
    active = useAppStore((s) => s.activeTaskId);
  const [title, setTitle] = useState(""),
    [priority, setPriority] = useState<Task["priority"]>("medium"),
    [estimate, setEstimate] = useState(25),
    [editing, setEditing] = useState<string | null>(null),
    [filter, setFilter] = useState("pending");
  const input = useRef<HTMLInputElement>(null),
    dragging = useRef<string | null>(null);
  const reduced = useReducedMotion();
  const shown = tasks.filter(
    (task) =>
      filter === "all" ||
      (filter === "done" ? task.completedAt : !task.completedAt),
  );
  const today = tasks.filter(
    (task) => task.completedAt && localDay(task.completedAt) === localDay(),
  ).length;
  const clear = () => {
    setTitle("");
    setPriority("medium");
    setEstimate(25);
    setEditing(null);
  };
  return (
    <section className="task-manager" aria-labelledby="tasks-heading">
      <div className="row-between">
        <h2 id="tasks-heading">{t("tasks")}</h2>
        <span className="task-today">
          {today} {b("done today", "أُنجزت اليوم")}
        </span>
      </div>
      <p className="task-subtitle">
        {b("Make a little space for what matters.", "افسح المجال لما يهمك.")}
      </p>
      <form
        className="task-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!title.trim()) return;
          editing
            ? edit(editing, title, priority, estimate)
            : add(title, priority, estimate);
          clear();
          input.current?.focus();
        }}
      >
        <div className="task-input-row">
          <input
            ref={input}
            aria-label={
              editing
                ? b("Edit task title", "تعديل عنوان المهمة")
                : t("taskPlaceholder")
            }
            maxLength={160}
            required
            placeholder={t("taskPlaceholder")}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            className="icon-button add-task-button"
            type="submit"
            aria-label={editing ? b("Save task", "حفظ المهمة") : t("addTask")}
          >
            {editing ? <Check size={20} /> : <Plus size={20} />}
          </button>
        </div>
        <div className="task-form-options">
          <label>
            <span>{b("Priority", "الأولوية")}</span>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Task["priority"])}
            >
              <option value="low">{b("Low", "منخفضة")}</option>
              <option value="medium">{b("Medium", "متوسطة")}</option>
              <option value="high">{b("High", "عالية")}</option>
            </select>
          </label>
          <label>
            <span>{b("Estimate (min)", "التقدير (دقيقة)")}</span>
            <input
              type="number"
              min="1"
              max="480"
              required
              value={estimate}
              onChange={(e) => setEstimate(Number(e.target.value))}
            />
          </label>
          {editing && (
            <button
              type="button"
              className="icon-button"
              onClick={clear}
              aria-label={b("Cancel editing", "إلغاء التعديل")}
            >
              <X size={18} />
            </button>
          )}
        </div>
      </form>
      <div className="task-filters">
        {["pending", "done", "all"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {t(f)}{" "}
            <span>
              {
                tasks.filter(
                  (task) =>
                    f === "all" ||
                    (f === "done" ? task.completedAt : !task.completedAt),
                ).length
              }
            </span>
          </button>
        ))}
      </div>
      <ul className="tasks-list">
        <>
          {shown.map((task) => {
            const index = tasks.findIndex((x) => x.id === task.id);
            return (
              <li
                key={task.id}
                className={`task-row ${task.completedAt ? "task-complete" : ""} ${active === task.id ? "task-active" : ""}`}
                draggable
                onDragStart={(e) => {
                  dragging.current = task.id;
                  e.dataTransfer.setData("text/plain", task.id);
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragging.current) reorder(dragging.current, task.id);
                  dragging.current = null;
                }}
              >
                <GripVertical
                  size={16}
                  className="drag-grip"
                  aria-hidden="true"
                />
                <motion.button
                  whileTap={reduced ? undefined : { scale: 0.85 }}
                  animate={{ scale: task.completedAt && !reduced ? 1.05 : 1 }}
                  className="task-checkbox"
                  onClick={() => toggle(task.id)}
                  aria-pressed={!!task.completedAt}
                  aria-label={`${task.completedAt ? b("Mark pending", "تحديد كغير مكتملة") : b("Complete task", "إكمال المهمة")}: ${task.title}`}
                >
                  {task.completedAt && <Check size={15} />}
                </motion.button>
                <div className="task-row-main">
                  <span className="task-title">{task.title}</span>
                  <span className={`task-priority priority-${task.priority}`}>
                    {b(
                      task.priority === "high"
                        ? "High priority"
                        : task.priority === "low"
                          ? "Low priority"
                          : "Medium priority",
                      task.priority === "high"
                        ? "أولوية عالية"
                        : task.priority === "low"
                          ? "أولوية منخفضة"
                          : "أولوية متوسطة",
                    )}{" "}
                    · {task.estimate} {b("min", "دقيقة")}
                  </span>
                </div>
                <div className="task-actions">
                  <button
                    className={`icon-button ${active === task.id ? "selected" : ""}`}
                    disabled={!!task.completedAt}
                    aria-pressed={active === task.id}
                    aria-label={`${b("Focus on", "التركيز على")}: ${task.title}`}
                    onClick={() => assign(active === task.id ? null : task.id)}
                  >
                    <Target size={16} />
                  </button>
                  <button
                    className="icon-button"
                    aria-label={`${b("Edit", "تعديل")}: ${task.title}`}
                    onClick={() => {
                      setEditing(task.id);
                      setTitle(task.title);
                      setPriority(task.priority);
                      setEstimate(task.estimate);
                      input.current?.focus();
                    }}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    className="icon-button"
                    aria-label={`${b("Delete", "حذف")}: ${task.title}`}
                    onClick={() => {
                      remove(task.id);
                      if (editing === task.id) clear();
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                  <div className="task-move">
                    <button
                      aria-label={`${b("Move up", "نقل للأعلى")}: ${task.title}`}
                      disabled={index === 0}
                      onClick={() => reorder(task.id, tasks[index - 1].id)}
                    >
                      <ChevronUp size={13} />
                    </button>
                    <button
                      aria-label={`${b("Move down", "نقل للأسفل")}: ${task.title}`}
                      disabled={index === tasks.length - 1}
                      onClick={() => reorder(task.id, tasks[index + 1].id)}
                    >
                      <ChevronDown size={13} />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </>
      </ul>
      {!shown.length && (
        <div className="task-empty">
          <LeafIcon />
          <p>
            {b(
              filter === "done"
                ? "Completed intentions will appear here."
                : "Start with one small intention. That’s enough.",
              filter === "done"
                ? "ستظهر المهام المكتملة هنا."
                : "ابدأ بمهمة صغيرة واحدة. هذا يكفي.",
            )}
          </p>
        </div>
      )}
      {!!tasks.length && (
        <div className="task-daily-progress">
          <span>
            {tasks.filter((t) => t.completedAt).length} / {tasks.length}{" "}
            {b("intentions complete", "مهام مكتملة")}
          </span>
          <progress
            value={tasks.filter((t) => t.completedAt).length}
            max={tasks.length}
          />
        </div>
      )}
    </section>
  );
}
function LeafIcon() {
  return <Target size={27} strokeWidth={1.2} />;
}
