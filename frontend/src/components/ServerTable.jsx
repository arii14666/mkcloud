
import { useRef, useState } from "react";
import api from "../services/api";

function ServerTable({
  tasks,
  loading,
  onEdit,
  loadTasks,
}) {
  const [deletingId, setDeletingId] = useState(null);
  const deleteLock = useRef(false);

  // MENGHAPUS TASK
  const handleDelete = async (id) => {
    if (deleteLock.current) return;

    const confirmDelete = window.confirm(
      "Yakin ingin menghapus task ini?"
    );

    if (!confirmDelete) return;

    deleteLock.current = true;
    setDeletingId(id);

    try {
      await api.delete(`/tasks/${id}`);

      await loadTasks();

    } catch (error) {
      console.error(
        "Error menghapus task:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        "Gagal menghapus data"
      );

      try {
        await loadTasks();
      } catch (refreshError) {
        console.error("Gagal memuat ulang data:", refreshError);
      }

    } finally {
      deleteLock.current = false;
      setDeletingId(null);
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="card shadow mt-4">
        <div className="card-body text-center">
          <p>Memuat data task...</p>
        </div>
      </div>
    );
  }

  const taskList = Array.isArray(tasks) ? tasks : [];

  // DATA KOSONG
  if (taskList.length === 0) {
    return (
      <div className="card shadow mt-4">
        <div className="card-header">
          <h5 className="mb-0">Task List</h5>
        </div>

        <div className="card-body text-center">
          <h5>Belum ada data.</h5>
          <p className="text-muted">
            Silakan tambahkan task baru.
          </p>
        </div>
      </div>
    );
  }

  // TABEL TASK
  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5 className="mb-0">Task List</h5>
      </div>

      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Status</th>
                <th>Tanggal Dibuat</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {taskList.map((task) => (
                <tr key={task.id}>
                  <td>{task.id}</td>

                  <td>{task.title}</td>

                  <td>
                    {task.completed ? (
                      <span className="badge bg-success">
                        Selesai
                      </span>
                    ) : (
                      <span className="badge bg-warning text-dark">
                        Belum Selesai
                      </span>
                    )}
                  </td>

                  <td>
                    {task.createdAt
                      ? new Date(task.createdAt).toLocaleString("id-ID")
                      : "-"}
                  </td>

                  <td>
                    <button
                      type="button"
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => onEdit(task)}
                      disabled={deletingId !== null}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(task.id)}
                      disabled={deletingId !== null}
                    >
                      {deletingId === task.id
                        ? "Menghapus..."
                        : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ServerTable;
