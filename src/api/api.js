import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:6153",
  headers: {
    "Content-Type": "application/json"
  }
});

export default API;