import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Customer } from '../types';
import { customerService } from '../services/customerService';

/** 顧客詳細ページ */
const CustomerDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await customerService.findById(Number(id));
        setCustomer(data);
      } catch {
        navigate('/customers');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  if (loading || !customer) return <p>読み込み中...</p>;

  return (
    <div>
      <div className="page-header">
        <h1>顧客詳細</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to={`/customers/${customer.id}/edit`} className="btn btn-primary">編集</Link>
          <Link to="/customers" className="btn btn-secondary">一覧に戻る</Link>
        </div>
      </div>

      <div className="card">
        <dl className="detail-grid">
          <dt>顧客ID</dt>
          <dd>{customer.id}</dd>
          <dt>会社名</dt>
          <dd>{customer.companyName}</dd>
          <dt>担当者名</dt>
          <dd>{customer.contactName}</dd>
          <dt>メールアドレス</dt>
          <dd>{customer.email}</dd>
          <dt>電話番号</dt>
          <dd>{customer.phone || '―'}</dd>
          <dt>住所</dt>
          <dd>{customer.address || '―'}</dd>
          <dt>業種</dt>
          <dd>{customer.industryName || '―'}</dd>
          <dt>登録日時</dt>
          <dd>{new Date(customer.createdAt).toLocaleString('ja-JP')}</dd>
          <dt>更新日時</dt>
          <dd>{new Date(customer.updatedAt).toLocaleString('ja-JP')}</dd>
        </dl>
      </div>
    </div>
  );
};

export default CustomerDetailPage;
