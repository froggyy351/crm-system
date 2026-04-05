import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Customer, CustomerRequest } from '../types';
import { customerService } from '../services/customerService';
import CustomerForm from '../components/CustomerForm';

/** 顧客編集ページ */
const CustomerEditPage: React.FC = () => {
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

  const initialValues: CustomerRequest = {
    companyName: customer.companyName,
    contactName: customer.contactName,
    email: customer.email,
    phone: customer.phone || '',
    address: customer.address || '',
    industryId: customer.industryId,
  };

  const handleSubmit = async (values: CustomerRequest) => {
    await customerService.update(Number(id), values);
  };

  return (
    <div>
      <div className="page-header">
        <h1>顧客編集</h1>
      </div>
      <CustomerForm initialValues={initialValues} onSubmit={handleSubmit} submitLabel="更新する" />
    </div>
  );
};

export default CustomerEditPage;
