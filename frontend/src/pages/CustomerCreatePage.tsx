import React from 'react';
import { CustomerRequest } from '../types';
import { customerService } from '../services/customerService';
import CustomerForm from '../components/CustomerForm';

/** 顧客登録ページ */
const CustomerCreatePage: React.FC = () => {
  const handleSubmit = async (values: CustomerRequest) => {
    await customerService.create(values);
  };

  return (
    <div>
      <div className="page-header">
        <h1>顧客登録</h1>
      </div>
      <CustomerForm onSubmit={handleSubmit} submitLabel="登録する" />
    </div>
  );
};

export default CustomerCreatePage;
