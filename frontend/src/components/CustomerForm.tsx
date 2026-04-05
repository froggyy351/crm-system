import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CustomerRequest, Industry, ValidationErrors } from '../types';
import { industryService } from '../services/industryService';

interface Props {
  initialValues?: CustomerRequest;
  onSubmit: (values: CustomerRequest) => Promise<void>;
  submitLabel: string;
}

/** 顧客登録・編集フォーム */
const CustomerForm: React.FC<Props> = ({ initialValues, onSubmit, submitLabel }) => {
  const navigate = useNavigate();
  const [industries, setIndustries] = useState<Industry[]>([]);
  const [values, setValues] = useState<CustomerRequest>(
    initialValues || {
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      address: '',
      industryId: null,
    }
  );
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    industryService.findAll().then(setIndustries);
  }, []);

  /** フロントエンドバリデーション */
  const validate = (): boolean => {
    const newErrors: ValidationErrors = {};
    if (!values.companyName.trim()) newErrors.companyName = '会社名は必須です';
    if (!values.contactName.trim()) newErrors.contactName = '担当者名は必須です';
    if (!values.email.trim()) {
      newErrors.email = 'メールアドレスは必須です';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = 'メールアドレスの形式が正しくありません';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit(values);
      navigate('/customers');
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setServerError(err.response?.data?.message || '保存に失敗しました');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: keyof CustomerRequest, value: string | number | null) => {
    setValues({ ...values, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ maxWidth: '600px' }}>
      {serverError && <div className="alert alert-error">{serverError}</div>}

      <div className="form-group">
        <label>会社名<span className="required">*</span></label>
        <input
          type="text"
          className={`form-control ${errors.companyName ? 'error' : ''}`}
          value={values.companyName}
          onChange={(e) => handleChange('companyName', e.target.value)}
        />
        {errors.companyName && <div className="error-message">{errors.companyName}</div>}
      </div>

      <div className="form-group">
        <label>担当者名<span className="required">*</span></label>
        <input
          type="text"
          className={`form-control ${errors.contactName ? 'error' : ''}`}
          value={values.contactName}
          onChange={(e) => handleChange('contactName', e.target.value)}
        />
        {errors.contactName && <div className="error-message">{errors.contactName}</div>}
      </div>

      <div className="form-group">
        <label>メールアドレス<span className="required">*</span></label>
        <input
          type="email"
          className={`form-control ${errors.email ? 'error' : ''}`}
          value={values.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />
        {errors.email && <div className="error-message">{errors.email}</div>}
      </div>

      <div className="form-group">
        <label>電話番号</label>
        <input
          type="text"
          className="form-control"
          value={values.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>住所</label>
        <input
          type="text"
          className="form-control"
          value={values.address}
          onChange={(e) => handleChange('address', e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>業種</label>
        <select
          className="form-control"
          value={values.industryId ?? ''}
          onChange={(e) => handleChange('industryId', e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">選択してください</option>
          {industries.map((ind) => (
            <option key={ind.id} value={ind.id}>{ind.name}</option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? '保存中...' : submitLabel}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/customers')}>
          キャンセル
        </button>
      </div>
    </form>
  );
};

export default CustomerForm;
