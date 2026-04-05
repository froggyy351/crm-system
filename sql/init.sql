-- エンコーディングをUTF-8に設定
SET client_encoding TO 'UTF8';

-- ============================================================
-- 顧客管理システム データベース初期化SQL
-- ============================================================

-- 既存テーブルを削除（再実行可能にするため）
DROP TABLE IF EXISTS customers CASCADE;
DROP TABLE IF EXISTS industries CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================================
-- テーブル定義
-- ============================================================

-- ユーザーテーブル
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'ROLE_USER',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 業種マスタ
CREATE TABLE industries (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    sort_order INTEGER NOT NULL DEFAULT 0
);

-- 顧客テーブル
CREATE TABLE customers (
    id BIGSERIAL PRIMARY KEY,
    company_name VARCHAR(200) NOT NULL,
    contact_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address VARCHAR(500),
    industry_id BIGINT REFERENCES industries(id),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- インデックス
CREATE INDEX idx_customers_industry_id ON customers(industry_id);
CREATE INDEX idx_customers_company_name ON customers(company_name);

-- ============================================================
-- 初期データ: ユーザー
-- パスワードはいずれも "password123" をBCryptでハッシュ化したもの
-- ============================================================
INSERT INTO users (username, password, role) VALUES
('admin', '$2a$10$e1o0ZuIxCjlIq31gi2goYeqpOg1VJodqec18PGynaxJmSlk1ZX0SG', 'ROLE_ADMIN'),
('user', '$2a$10$e1o0ZuIxCjlIq31gi2goYeqpOg1VJodqec18PGynaxJmSlk1ZX0SG', 'ROLE_USER');

-- ============================================================
-- 初期データ: 業種マスタ（10件）
-- ============================================================
INSERT INTO industries (name, sort_order) VALUES
('情報通信業', 1),
('製造業', 2),
('金融・保険業', 3),
('小売業', 4),
('建設業', 5),
('不動産業', 6),
('運輸・物流業', 7),
('医療・福祉', 8),
('教育・学習支援業', 9),
('飲食・宿泊業', 10);

-- ============================================================
-- 初期データ: 顧客（30件）
-- ============================================================
INSERT INTO customers (company_name, contact_name, email, phone, address, industry_id) VALUES
('株式会社テクノソリューションズ', '田中 太郎', 'tanaka@techno-solutions.co.jp', '03-1234-5678', '東京都千代田区丸の内1-1-1', 1),
('東日本精密工業株式会社', '鈴木 一郎', 'suzuki@higashinihon-seimitsu.co.jp', '045-234-5678', '神奈川県横浜市中区港町2-3-4', 2),
('三栄ファイナンシャルグループ株式会社', '佐藤 花子', 'sato@sanei-fg.co.jp', '03-3456-7890', '東京都中央区日本橋3-5-1', 3),
('株式会社マルシェホールディングス', '高橋 健太', 'takahashi@marche-hd.co.jp', '06-1234-5678', '大阪府大阪市北区梅田4-2-1', 4),
('大成建設工業株式会社', '伊藤 美咲', 'ito@taisei-kensetsu.co.jp', '052-345-6789', '愛知県名古屋市中村区名駅5-1-1', 5),
('株式会社クラウドネクスト', '渡辺 翔太', 'watanabe@cloudnext.co.jp', '03-2345-6789', '東京都渋谷区神宮前6-1-1', 1),
('北海道マテリアル株式会社', '山本 裕子', 'yamamoto@hokkaido-material.co.jp', '011-234-5678', '北海道札幌市中央区大通西3-2-1', 2),
('西日本フィナンシャルパートナーズ株式会社', '中村 大輔', 'nakamura@nishi-fp.co.jp', '092-345-6789', '福岡県福岡市博多区博多駅前1-1-1', 3),
('株式会社フレッシュマート', '小林 さくら', 'kobayashi@freshmart.co.jp', '048-456-7890', '埼玉県さいたま市大宮区桜木町2-1-1', 4),
('株式会社アーバンプランニング', '加藤 隆', 'kato@urban-planning.co.jp', '03-4567-8901', '東京都新宿区西新宿7-1-1', 6),
('九州ロジスティクス株式会社', '吉田 恵', 'yoshida@kyushu-logistics.co.jp', '096-567-8901', '熊本県熊本市中央区水道町1-1-1', 7),
('株式会社メディカルフロンティア', '山田 真一', 'yamada@medical-frontier.co.jp', '03-5678-9012', '東京都文京区本郷3-1-1', 8),
('株式会社エデュケーションラボ', '松本 由美', 'matsumoto@edu-lab.co.jp', '075-678-9012', '京都府京都市左京区吉田本町1-1', 9),
('株式会社グランドダイニング', '井上 浩二', 'inoue@grand-dining.co.jp', '06-7890-1234', '大阪府大阪市中央区心斎橋筋2-1-1', 10),
('株式会社サイバーブリッジ', '木村 あかね', 'kimura@cyberbridge.co.jp', '03-8901-2345', '東京都港区六本木8-1-1', 1),
('関東プレシジョン株式会社', '林 誠', 'hayashi@kanto-precision.co.jp', '027-901-2345', '群馬県高崎市栄町3-1-1', 2),
('株式会社あおぞらキャピタル', '斎藤 明日香', 'saito@aozora-capital.co.jp', '03-0123-4567', '東京都千代田区大手町2-2-1', 3),
('株式会社ライフスタイルプラス', '清水 拓也', 'shimizu@lifestyle-plus.co.jp', '078-012-3456', '兵庫県神戸市中央区三宮町1-1-1', 4),
('北陸総合建設株式会社', '山口 智子', 'yamaguchi@hokuriku-kensetsu.co.jp', '076-123-4567', '石川県金沢市広坂1-1-1', 5),
('株式会社首都圏不動産パートナーズ', '松田 健一', 'matsuda@shutoken-fudosan.co.jp', '03-1357-2468', '東京都豊島区東池袋3-1-1', 6),
('東北トランスポート株式会社', '岡田 優花', 'okada@tohoku-transport.co.jp', '022-246-8135', '宮城県仙台市青葉区中央1-1-1', 7),
('株式会社ヘルスケアイノベーション', '藤田 和也', 'fujita@healthcare-innovation.co.jp', '06-2468-1357', '大阪府大阪市北区中之島4-1-1', 8),
('株式会社アカデミックサポート', '後藤 麻衣', 'goto@academic-support.co.jp', '052-135-7924', '愛知県名古屋市千種区不老町1-1', 9),
('株式会社おもてなしホスピタリティ', '長谷川 亮', 'hasegawa@omotenashi-h.co.jp', '03-7924-1358', '東京都台東区浅草2-1-1', 10),
('株式会社デジタルフォース', '村上 真理子', 'murakami@digital-force.co.jp', '03-9876-5432', '東京都品川区大崎5-1-1', 1),
('中部精機株式会社', '近藤 達也', 'kondo@chubu-seiki.co.jp', '053-876-5432', '静岡県浜松市中区板屋町1-1-1', 2),
('株式会社セーフティインシュアランス', '石井 瞳', 'ishii@safety-insurance.co.jp', '03-7654-3210', '東京都千代田区有楽町1-1-1', 3),
('株式会社グリーンマーケット', '前田 俊介', 'maeda@green-market.co.jp', '082-654-3210', '広島県広島市中区紙屋町2-1-1', 4),
('四国建設株式会社', '小川 理恵', 'ogawa@shikoku-kensetsu.co.jp', '087-543-2109', '香川県高松市番町1-1-1', 5),
('株式会社データインサイト', '阿部 勇気', 'abe@data-insight.co.jp', '03-4321-0987', '東京都目黒区中目黒3-1-1', 1);
