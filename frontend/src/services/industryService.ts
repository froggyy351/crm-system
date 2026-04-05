import api from './api';
import { Industry, IndustryRequest } from '../types';

/** 業種マスタサービス */
export const industryService = {
  /** 全件取得 */
  async findAll(): Promise<Industry[]> {
    const { data } = await api.get<Industry[]>('/industries');
    return data;
  },

  /** ID指定で取得 */
  async findById(id: number): Promise<Industry> {
    const { data } = await api.get<Industry>(`/industries/${id}`);
    return data;
  },

  /** 新規登録 */
  async create(request: IndustryRequest): Promise<Industry> {
    const { data } = await api.post<Industry>('/industries', request);
    return data;
  },

  /** 更新 */
  async update(id: number, request: IndustryRequest): Promise<Industry> {
    const { data } = await api.put<Industry>(`/industries/${id}`, request);
    return data;
  },

  /** 削除 */
  async delete(id: number): Promise<void> {
    await api.delete(`/industries/${id}`);
  },
};
