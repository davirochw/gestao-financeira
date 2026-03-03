import axios from 'axios';
import toast from 'react-hot-toast';

const api = axios.create({ baseURL: '/api' });

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err.response?.data?.message || 'Erro inesperado. Tente novamente.';
    if (err.response?.status !== 404) toast.error(msg);
    return Promise.reject(err);
  }
);

export default api;
