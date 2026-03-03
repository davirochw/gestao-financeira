import api from './api';
import { RelatoriosPessoas, RelatoriosCategorias } from '../types';

export const relatorioPessoas    = () => api.get<RelatoriosPessoas>('/relatorios/pessoas').then(r => r.data);
export const relatorioCategorias = () => api.get<RelatoriosCategorias>('/relatorios/categorias').then(r => r.data);
