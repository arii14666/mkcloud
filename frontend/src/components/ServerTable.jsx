import api from "../services/api";

function ServerTable({
  tasks,
  loading,
  onEdit,
  loadTasks,
}) {
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus task ini?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/tasks/${id}`);
      await loadTasks();
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus data");
    }
  };

  if (loading) {
    return (
      <div className="card shadow mt-4">
        <div className="card-body text-center">
          <h5>Loading data...</h5>
        </div>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="card shadow mt-4">
        <div className="card-body text-center">
          <h5>Belum ada data.</h5>
          <p className="text-muted">
            Silakan tambahkan task baru.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow mt-4">
      <div className="card-header">
        <h5 className="mb-0">
          Task List
        </h5>
      </div>

      <div className="card-body">
        <table className="table table-striped table-hover">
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
            {tasks.map((task) => (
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
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => onEdit(task)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ServerTable;
