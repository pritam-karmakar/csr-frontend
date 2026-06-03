import axios from 'axios';

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL, // Replace with your API base URL
  timeout: 120000, // Set timeout to 120 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

// axiosInstance.interceptors.request.use(
//   response => response,
//   async error => {
//     const originalRequest = error.config;
//     if(error.response && error.response === 401 && !originalRequest._retry){
//       originalRequest._retry = true;
//       try {
//         const { data } = await axiosInstance.post('/refresh');
//         localStorage.setItem("token", data.accessToken);
//         originalRequest.headers['Authorization'] = `Bearer ${data.accessToken}`;
//         return axiosInstance(originalRequest);
//       } catch (error) {
//         window.location.href = '/login';
//       }
//     }
//     return Promise.reject(error);
//   }
// )

// Add a request interceptor
axiosInstance.interceptors.request.use(
  (config:any) => {
    // Add authorization token or other headers here if needed
    const token = localStorage.getItem('token'); // Example of getting a token from local storage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    // return Promise.reject(error);
    return error;
  }
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
  response => {
    return response.data.body ? response.data.body : response.data;
  },
  error => {
    if (error.response && error.response.status === 401) {
      // Handle unauthorized access, for example, by redirecting to the login page
      window.location.href = '/login';
    }
    // return Promise.reject(error);
    return error;
  }
);

export default axiosInstance;
