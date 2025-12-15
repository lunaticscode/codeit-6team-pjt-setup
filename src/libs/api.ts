import axios, { isAxiosError } from "axios";
import { API_BASE_URL } from "../utils/config";

// axios
/**
    1) Base URL(+ config)
    2) api instance
    3) interceptor
 */

// 1)
axios.defaults.baseURL = API_BASE_URL; //
axios.defaults.headers.common["Content-Type"] = "application/json";
axios.defaults.timeout = 5000; // ms

// 2)
// OOP(Object Oriented Programming)
const api = axios.create();

// 3)
// Interceptors
// Request :: [Client] ----[Interceptor]----> [Server]
api.interceptors.request.use(
  (req) => {
    if (req.data instanceof FormData) {
      req.headers["Content-Type"] = "multipart/form-data";
    }
    return req;
  },
  (err) => {
    if (isAxiosError(err)) {
    } else {
      // throw or return
    }
  }
);

// Response :: [Client] <---- [Interceptor] ---- [Server]
api.interceptors.response.use(
  (res) => {
    return res;
  },
  (err) => {
    if (isAxiosError(err)) {
    } else {
      // throw or return
    }
  }
);

export default api;
