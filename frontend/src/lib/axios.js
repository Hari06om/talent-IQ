import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  withCredentials: true, //by adding this field  browser all send the cookies to server automatically on every single request
  timeout: 10000, // 10 seconds timeout
});

export default axiosInstance;