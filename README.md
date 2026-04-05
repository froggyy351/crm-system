# 顧客管理システム（CRM）

リバースエンジニアリングしながら学習できるようにClaude Codeによって作られた、Spring Boot + React + PostgreSQL を使った顧客管理アプリケーションです。

## 技術スタック

| レイヤー | 技術 |
|---------|------|
| バックエンド | Java 24 + Spring Boot 3.4 |
| フロントエンド | React 18 + TypeScript |
| データベース | PostgreSQL 17 |
| 認証 | JWT（Spring Security） |
| バッチ | Spring Batch + Spring Scheduler |

## 前提条件

- Java 24
- Node.js 22
- PostgreSQL 17
- Maven 3.9+

## セットアップ手順

### 1. データベース作成

```bash
# PostgreSQLに接続してデータベースを作成
psql -U postgres
CREATE DATABASE crm_db;
\q

# 初期データ投入
psql -U postgres -d crm_db -f sql/init.sql
```

### 2. バックエンド起動

```bash
cd backend

# DB接続情報を環境に合わせて変更（必要な場合）
# src/main/resources/application.yml を編集

# ビルド＆起動
mvn spring-boot:run
```

バックエンドは `http://localhost:8080` で起動します。

### 3. フロントエンド起動

```bash
cd frontend
npm install
npm start
```

フロントエンドは `http://localhost:3000` で起動します。

## 初期ユーザー

| ユーザー名 | パスワード | ロール |
|-----------|-----------|--------|
| admin | password123 | 管理者（ROLE_ADMIN） |
| user | password123 | 一般ユーザー（ROLE_USER） |

## API エンドポイント

### 認証
| メソッド | パス | 説明 |
|---------|------|------|
| POST | `/api/auth/login` | ログイン |

### 顧客
| メソッド | パス | 説明 |
|---------|------|------|
| GET | `/api/customers` | 顧客一覧取得 |
| GET | `/api/customers/{id}` | 顧客詳細取得 |
| POST | `/api/customers` | 顧客登録 |
| PUT | `/api/customers/{id}` | 顧客更新 |
| DELETE | `/api/customers/{id}` | 顧客削除 |

### 業種マスタ
| メソッド | パス | 説明 |
|---------|------|------|
| GET | `/api/industries` | 業種一覧取得 |
| GET | `/api/industries/{id}` | 業種詳細取得 |
| POST | `/api/industries` | 業種登録 |
| PUT | `/api/industries/{id}` | 業種更新 |
| DELETE | `/api/industries/{id}` | 業種削除 |

### バッチ
| メソッド | パス | 説明 |
|---------|------|------|
| POST | `/api/batch/export-csv` | CSVエクスポート手動実行 |

## バッチ処理

### CSVエクスポート

全顧客データをCSVファイルに出力します。

**出力先:** `backend/csv-export/` ディレクトリ
**ファイル名:** `customers_yyyyMMdd_HHmmss.csv`

#### 手動実行

```bash
# JWTトークンを取得
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}' | jq -r '.token')

# CSVエクスポート実行
curl -X POST http://localhost:8080/api/batch/export-csv \
  -H "Authorization: Bearer $TOKEN"
```

#### 自動実行（スケジューラー）

Spring Schedulerにより **毎日0:00** に自動実行されます。

設定箇所: `CsvExportScheduler.java`
```java
@Scheduled(cron = "0 0 0 * * *")
```

cron式を変更することで実行タイミングを調整できます。

## プロジェクト構成

```
crm-system/
├── backend/
│   └── src/main/java/com/example/crm/
│       ├── config/         # セキュリティ・JWT設定
│       ├── controller/     # REST APIコントローラ
│       ├── dto/            # データ転送オブジェクト
│       ├── entity/         # JPAエンティティ
│       ├── exception/      # 例外ハンドリング
│       ├── repository/     # データアクセス層
│       ├── service/        # ビジネスロジック層
│       └── batch/          # Spring Batch設定
├── frontend/
│   └── src/
│       ├── components/     # 共通コンポーネント
│       ├── pages/          # 画面コンポーネント
│       ├── services/       # API通信サービス
│       └── types/          # TypeScript型定義
└── sql/
    └── init.sql            # DB初期化SQL
```
