import api from "../services/api";

function ServerTable({
  tasks,
  loading,
  onEdit,
  loadTasks,
}) {
  // =====================================
  // DELETE (akan dipakai pada tahap berikutnya)
  // =====================================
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

  // =====================================
  // LOADING
  // =====================================
  if (loading) {
    return (
      <div className="card shadow mt-4">
        <div className="card-body text-center">
          <h5>Loading data...</h5>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="card shadow mt-4">
        <div className="card-body text-center">
          <h4> </h4>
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
        <table className="table table-striped table hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th width="180">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {
              tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    {task.id}
                  </td>
                  <td>
                    {task.title}
                  </td>
                  <td>
                    {task.description}
                  </td>
                  <td>
                    {task.status}
                  </td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        onEdit(task)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(task.id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ServerTable;
```[cite: 2, 3, 4]

*(Catatan: pada tag `<table>`, di gambar tertulis `className="table table-striped table hover"`—jika ingin memakai efek *hover* Bootstrap yang valid, biasanya ditulis `table-hover`, dan `<h4> </h4>` kosong bisa dihapus jika memang tidak diperlukan[cite: 2, 3].)*
