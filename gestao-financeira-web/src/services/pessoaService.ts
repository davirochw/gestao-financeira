import api from './api';
import { Pessoa, CriarPessoaDto, AtualizarPessoaDto } from '../types';

export const listarPessoas   = () => api.get<Pessoa[]>('/pessoas').then(r => r.data);
export const criarPessoa     = (dto: CriarPessoaDto) => api.post<Pessoa>('/pessoas', dto).then(r => r.data);
export const atualizarPessoa = (id: string, dto: AtualizarPessoaDto) => api.put<Pessoa>(`/pessoas/${id}`, dto).then(r => r.data);
export const deletarPessoa   = (id: string) => api.delete(`/pessoas/${id}`);
