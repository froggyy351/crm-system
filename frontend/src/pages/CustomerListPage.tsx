import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Customer } from '../types';
import { customerService } from '../services/customerService';

/** 顧客一覧ページ */
const CustomerListPage: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const data = await customerService.findAll();
      setCustomers(data);
    } catch {
      setError('顧客データの取得に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number, companyName: string) => {
    if (!window.confirm(`「${companyName}」を削除してよろしいですか？`)) return;
    try {
      await customerService.delete(id);
      setCustomers(customers.filter((c) => c.id !== id));
    } catch {
      setError('削除に失敗しました');
    }
  };

  if (loading) return <p>読み込み中...</p>;

  return (
    <div>
      <div className="page-header">
        <h1>顧客一覧</h1>
        <Link to="/customers/new" className="btn btn-primary">新規登録</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>会社名</th>
            <th>担当者名</th>
            <th>メールアドレス</th>
            <th>電話番号</th>
            <th>業種</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>
                <Link to={`/customers/${customer.id}`}>{customer.companyName}</Link>
              </td>
              <td>{customer.contactName}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>{customer.industryName}</td>
              <td className="actions">
                <Link to={`/customers/${customer.id}/edit`} className="btn btn-secondary btn-sm">
                  編集
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(customer.id, customer.companyName)}
                >
                  削除
                </button>
              </td>
            </tr>
          ))}
          {customers.length === 0 && (
            <tr><td colSpan={7} style={{ textAlign: 'center' }}>データがありません</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerListPage;
