import axios from "axios";
const hostname = window.location.hostname;

const isLocal =
  hostname === "localhost" || hostname.startsWith("172.20.3.");
const axiosInstance = axios.create({
  baseURL: isLocal
    ? import.meta.env.VITE_API_BASE_URL
    : import.meta.env.VITE_API_PROD_URL,
  timeout: 60000,
  withCredentials: true,
});

// Interceptor for response handling
axiosInstance.interceptors.response.use(
  (response) => {
    // All 2XX responses go through here
    return response;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      switch (status) {
        case 400:
          console.error(`Bad Request. Please check the URL.${data}`);
          break;
        case 401:
          console.error(`Unauthorized. Please login again.${data}`);
          break;
        case 403:
          console.error(`Forbidden. You do not have access.${data}`);
          break;
        case 404:
          console.error(
            `Not Found. The requested resource does not exist.${data}`
          );
          break;
        case 500:
          console.error(
            `Internal Server Error. Please try again later.${data}`
          );
          break;
        default:
          console.error(`Error ${status}: ${data}`);
          break;
      }
    } else if (error.request) {
      console.error(`Network error: No Response Recevied ${error.request}`);
    } else {
      console.error(`Error: ${error.message}`);
    }

    return Promise.reject({
      isAxiosError: true,
      message: error.response?.data?.message || error.message || "unknown",
      status: error.response?.status,
      data: error.response?.data,
      originalError: error,
    });
  }
);
export default axiosInstance;
