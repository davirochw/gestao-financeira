import api from './api';
import { Categoria, CriarCategoriaDto } from '../types';

export const listarCategorias = () => api.get<Categoria[]>('/categorias').then(r => r.data);
export const criarCategoria   = (dto: CriarCategoriaDto) => api.post<Categoria>('/categorias', dto).then(r => r.data);
