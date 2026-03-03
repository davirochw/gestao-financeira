import api from './api';
import { Transacao, CriarTransacaoDto } from '../types';

export const listarTransacoes = () => api.get<Transacao[]>('/transacoes').then(r => r.data);
export const criarTransacao   = (dto: CriarTransacaoDto) => api.post<Transacao>('/transacoes', dto).then(r => r.data);
