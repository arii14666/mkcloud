
import { useState } from "react";
import api from "../services/api";

function ServerForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const save = async (e) => {
    e.preventDefault();

    await api.post("/tasks", {
      title,
      description
    });

    window.location.reload();
  };

  return (
    <form onSubmit={save}>
      <div className="mb-3">
        <label>Title</label>
        <input
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label>Description</label>
        <textarea
          className="form-control"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
      </div>

      <button className="btn btn-primary">
        Save
      </button>
    </form>
  );
}

export default ServerForm;
