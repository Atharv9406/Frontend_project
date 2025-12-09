import axios from "axios";

const BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

export const API = axios.create({
  baseURL: BASE
});
