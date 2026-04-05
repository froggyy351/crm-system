import React, { useEffect, useState } from 'react';
import { Industry, IndustryRequest } from '../types';
import { industryService } from '../services/industryService';

/** 業種マスタ一覧・管理ページ */
const IndustryListPage: React.FC = () => {
  const [industries, setIndustries] = useState<Industry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 新規登録フォーム
  const [newName, setNewName] = useState('');
  const [newSortOrder, setNewSortOrder] = useState(0);

  // 編集中の業種
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editSortOrder, setEditSortOrder] = useState(0);

  useEffect(() => {
    loadIndustries();
  }, []);

  const loadIndustries = async () => {
    try {
      const data = await industryService.findAll();
      setIndustries(data);
    } catch {
      setError('業種データの取得に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  const clearMessages = () => {
    setError('');
    setSuccess('');
  };

  /** 新規登録 */
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    if (!newName.trim()) {
      setError('業種名を入力してください');
      return;
    }
    try {
      await industryService.create({ name: newName, sortOrder: newSortOrder });
      setNewName('');
      setNewSortOrder(0);
      setSuccess('業種を登録しました');
      await loadIndustries();
    } catch (err: any) {
      setError(err.response?.data?.message || '登録に失敗しました');
    }
  };

  /** 編集開始 */
  const startEdit = (industry: Industry) => {
    setEditingId(industry.id);
    setEditName(industry.name);
    setEditSortOrder(industry.sortOrder);
    clearMessages();
  };

  /** 編集保存 */
  const handleUpdate = async () => {
    clearMessages();
    if (!editName.trim()) {
      setError('業種名を入力してください');
      return;
    }
    try {
      await industryService.update(editingId!, { name: editName, sortOrder: editSortOrder });
      setEditingId(null);
      setSuccess('業種を更新しました');
      await loadIndustries();
    } catch (err: any) {
      setError(err.response?.data?.message || '更新に失敗しました');
    }
  };

  /** 削除 */
  const handleDelete = async (id: number, name: string) => {
    clearMessages();
    if (!window.confirm(`「${name}」を削除してよろしいですか？`)) return;
    try {
      await industryService.delete(id);
      setSuccess('業種を削除しました');
      await loadIndustries();
    } catch (err: any) {
      setError(err.response?.data?.message || '削除に失敗しました');
    }
  };

  if (loading) return <p>読み込み中...</p>;

  return (
    <div>
      <div className="page-header">
        <h1>業種マスタ</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {/* 新規登録フォーム */}
      <form className="inline-form" onSubmit={handleCreate}>
        <input
          type="text"
          className="form-control"
          placeholder="業種名"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          type="number"
          className="form-control sort-order-input"
          placeholder="並び順"
          value={newSortOrder}
          onChange={(e) => setNewSortOrder(Number(e.target.value))}
        />
        <button type="submit" className="btn btn-primary">追加</button>
      </form>

      {/* 一覧テーブル */}
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>業種名</th>
            <th>並び順</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {industries.map((industry) => (
            <tr key={industry.id}>
              <td>{industry.id}</td>
              <td>
                {editingId === industry.id ? (
                  <input
                    type="text"
                    className="form-control"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  industry.name
                )}
              </td>
              <td>
                {editingId === industry.id ? (
                  <input
                    type="number"
                    className="form-control"
                    style={{ width: '80px' }}
                    value={editSortOrder}
                    onChange={(e) => setEditSortOrder(Number(e.target.value))}
                  />
                ) : (
                  industry.sortOrder
                )}
              </td>
              <td className="actions">
                {editingId === industry.id ? (
                  <>
                    <button className="btn btn-primary btn-sm" onClick={handleUpdate}>保存</button>
                    <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>
                      取消
                    </button>
                  </>
                ) : (
                  <>
                    <button className="btn btn-secondary btn-sm" onClick={() => startEdit(industry)}>
                      編集
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(industry.id, industry.name)}
                    >
                      削除
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
          {industries.length === 0 && (
            <tr><td colSpan={4} style={{ textAlign: 'center' }}>データがありません</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default IndustryListPage;
