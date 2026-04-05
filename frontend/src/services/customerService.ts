import api from './api';
import { Customer, CustomerRequest } from '../types';

/** 顧客サービス */
export const customerService = {
  /** 全件取得 */
  async findAll(): Promise<Customer[]> {
    const { data } = await api.get<Customer[]>('/customers');
    return data;
  },

  /** ID指定で取得 */
  async findById(id: number): Promise<Customer> {
    const { data } = await api.get<Customer>(`/customers/${id}`);
    return data;
  },

  /** 新規登録 */
  async create(request: CustomerRequest): Promise<Customer> {
    const { data } = await api.post<Customer>('/customers', request);
    return data;
  },

  /** 更新 */
  async update(id: number, request: CustomerRequest): Promise<Customer> {
    const { data } = await api.put<Customer>(`/customers/${id}`, request);
    return data;
  },

  /** 削除 */
  async delete(id: number): Promise<void> {
    await api.delete(`/customers/${id}`);
  },
};
