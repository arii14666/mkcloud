import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-6cee53d1.up.railway.app"
});

export default api;
