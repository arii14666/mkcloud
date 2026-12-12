import { useEffect, useState } from "react";
import api from "../services/api";

function ServerForm({
  editingTask,
  setEditingTask,
  loadTasks,
}) {
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setCompleted(Boolean(editingTask.completed));
    } else {
      setTitle("");
      setCompleted(false);
    }
  }, [editingTask]);

  const save = async (e) => {
    e.preventDefault();

    try {
      const data = {
        title: title.trim(),
        completed,
      };

      if (editingTask) {
        await api.put(`/tasks/${editingTask.id}`, data);
      } else {
        await api.post("/tasks", data);
      }

      await loadTasks();

      setTitle("");
      setCompleted(false);
      setEditingTask(null);

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Gagal menyimpan data");
    }
  };

  const cancelEdit = () => {
    setTitle("");
    setCompleted(false);
    setEditingTask(null);
  };

  return (
    <div className="card shadow">
      <div className="card-header">
        <h5>
          {editingTask ? "Edit Task" : "Tambah Task"}
        </h5>
      </div>

      <div className="card-body">
        <form onSubmit={save}>
          <div className="mb-3">
            <label className="form-label">
              Title
            </label>

            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masukkan nama task"
              required
            />
          </div>

          <div className="form-check mb-3">
            <input
              type="checkbox"
              className="form-check-input"
              id="completed"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
            />

            <label className="form-check-label" htmlFor="completed">
              Task sudah selesai
            </label>
          </div>

          <button
            className="btn btn-primary me-2"
            type="submit"
          >
            {editingTask ? "Update" : "Save"}
          </button>

          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default ServerForm;
