/** ログインリクエスト */
export interface LoginRequest {
  username: string;
  password: string;
}

/** ログインレスポンス */
export interface LoginResponse {
  token: string;
  username: string;
  role: string;
}

/** 業種 */
export interface Industry {
  id: number;
  name: string;
  sortOrder: number;
}

/** 業種リクエスト */
export interface IndustryRequest {
  name: string;
  sortOrder: number;
}

/** 顧客 */
export interface Customer {
  id: number;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  industryId: number | null;
  industryName: string;
  createdAt: string;
  updatedAt: string;
}

/** 顧客リクエスト */
export interface CustomerRequest {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  industryId: number | null;
}

/** バリデーションエラー */
export interface ValidationErrors {
  [field: string]: string;
}

/** APIエラーレスポンス */
export interface ApiError {
  message: string;
  errors?: ValidationErrors;
}
