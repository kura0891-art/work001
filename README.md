# PCまかぜ - 高齢者向けパソコンボランティア ホームページ

## 概要

PCまかぜ（高齢者向けパソコンボランティア）のホームページです。
シニア向けのわかりやすく、親しみやすいデザインを採用しています。

## ファイル構成

```
pcmakazee/
├── index.html              # ホームページ
├── about.html              # PCまかぜについて
├── services.html           # サービス内容
├── volunteer.html          # ボランティア募集
├── contact.html            # お問い合わせ
├── privacy.html            # プライバシーポリシー
├── css/
│   └── style.css           # スタイルシート
├── js/
│   └── script.js           # JavaScript（フォーム処理）
├── app.py                  # Flask バックエンド
├── requirements.txt        # Python依存関係
└── README.md               # このファイル
```

## 機能

- ✅ レスポンシブデザイン（PC、タブレット、スマートフォン対応）
- ✅ 高齢者向けシンプルで見やすいUI
- ✅ お問い合わせフォーム
- ✅ ボランティア応募フォーム
- ✅ メール送信機能（確認メール自動送信）
- ✅ 高コントラスト・大きなフォント対応

## 開発環境セットアップ

### 必要な環境

- Python 3.7以上
- pip（Pythonパッケージマネージャー）

### インストール手順

1. **依存関係をインストール**

```bash
pip install -r requirements.txt --break-system-packages
```

2. **サーバーを起動**

```bash
python3 app.py
```

3. **ブラウザでアクセス**

```
http://localhost:5000
```

## 環境変数設定

開発環境では、以下の環境変数をデフォルト値で使用します。
本番環境では、環境変数で設定してください。

| 変数名 | デフォルト値 | 説明 |
|--------|-------------|------|
| `USE_TEST_MODE` | `true` | テストモード（メールファイルに出力） |
| `SMTP_SERVER` | `localhost` | SMTPサーバーアドレス |
| `SMTP_PORT` | `25` | SMTPサーバーポート |
| `ADMIN_EMAIL` | `info@pcmakazee.jp` | 管理者メールアドレス |
| `FLASK_DEBUG` | `false` | Flask デバッグモード |
| `PORT` | `5000` | サーバーポート |

### テストモード（開発環境）

テストモードが有効な場合、メールはファイル（`email_log_YYYYMMDD_HHMMSS.txt`）に出力されます。

```bash
# テストモードで起動
USE_TEST_MODE=true python3 app.py
```

### 本番環境での設定

```bash
# メール送信を有効化し、本番SMTPサーバーを使用
USE_TEST_MODE=false \
SMTP_SERVER=smtp.gmail.com \
SMTP_PORT=587 \
ADMIN_EMAIL=your-admin@example.com \
FLASK_DEBUG=false \
python3 app.py
```

## ページ一覧

### 1. ホームページ（index.html）
- PCまかぜの紹介
- 主な特徴
- 無料体験講座のご案内
- 最新情報

### 2. PCまかぜについて（about.html）
- 団体概要
- 理念・大切にしていること
- 実績
- スタッフ紹介
- 会場情報

### 3. サービス内容（services.html）
- パソコン基本講座
- メール・インターネット講座
- SNS入門講座
- ビデオ会議入門講座
- カスタムサポート
- オンラインサポート

### 4. ボランティア募集（volunteer.html）
- 求める人物像
- 活動内容
- 応募条件
- 研修体制
- 特典・待遇
- よくある質問

### 5. お問い合わせ（contact.html）
- 直接連絡先
- 会場情報
- お問い合わせフォーム
- よくある質問

### 6. プライバシーポリシー（privacy.html）
- 個人情報の取り扱いについて

## フォーム機能

### お問い合わせフォーム

**エンドポイント**: `POST /api/contact`

必須項目:
- `name`: お名前
- `email`: メールアドレス
- `message`: お問い合わせ内容

オプション項目:
- `phone`: 電話番号
- `category`: お問い合わせ種別

送信時の動作:
1. 入力値のバリデーション
2. 管理者にメール送信
3. ユーザーに確認メール送信
4. JSONレスポンス返却

### ボランティア応募フォーム

**エンドポイント**: `POST /api/volunteer`

必須項目:
- `name`: お名前
- `email`: メールアドレス
- `phone`: 電話番号

オプション項目:
- `experience`: ボランティア経験

送信時の動作:
1. 入力値のバリデーション
2. 管理者にメール送信
3. ユーザーに確認メール送信
4. JSONレスポンス返却

## テスト実行手順

### 1. サーバー起動時のテスト

```bash
# サーバー起動
python3 app.py

# ターミナル出力例:
# 2026-03-09 XX:XX:XX,XXX - INFO - ==================================================
# 2026-03-09 XX:XX:XX,XXX - INFO - PCまかぜ ホームページサーバー
# 2026-03-09 XX:XX:XX,XXX - INFO - ==================================================
# 2026-03-09 XX:XX:XX,XXX - INFO - SMTP Server: localhost:25
# 2026-03-09 XX:XX:XX,XXX - INFO - Admin Email: info@pcmakazee.jp
# 2026-03-09 XX:XX:XX,XXX - INFO - Test Mode: ON
# 2026-03-09 XX:XX:XX,XXX - INFO - ==================================================
# 2026-03-09 XX:XX:XX,XXX - INFO - Starting server on http://localhost:5000
# 2026-03-09 XX:XX:XX,XXX - INFO - Debug mode: OFF
```

### 2. ページ表示テスト

ブラウザで以下のURLにアクセスして、各ページが正常に表示されることを確認してください。

- http://localhost:5000 - ホームページ
- http://localhost:5000/about - PCまかぜについて
- http://localhost:5000/services - サービス内容
- http://localhost:5000/volunteer - ボランティア募集
- http://localhost:5000/contact - お問い合わせ
- http://localhost:5000/privacy - プライバシーポリシー

### 3. フォーム送信テスト

#### ステップ1: ブラウザでテスト

1. ブラウザで http://localhost:5000/contact を開く
2. フォームに以下のサンプルデータを入力:
   - 名前: 田中太郎
   - メール: tanaka@example.com
   - 電話: 090-XXXX-XXXX
   - 内容: テストメールです
3. 「送信する」ボタンをクリック
4. 成功メッセージが表示されることを確認

#### ステップ2: メールログの確認

テストモード有効時、メールは以下のファイルに出力されます:

```bash
# メールログの確認
cat email_log_*.txt

# 出力例:
# To: tanaka@example.com
# Subject: PCまかぜ - お問い合わせを受け付けました
# Date: 2026-03-09 XX:XX:XX.XXXXXX
#
# 田中太郎 様
#
# いつもPCまかぜをご利用いただきありがとうございます。
# ...
```

### 4. ボランティア応募フォームテスト

同様の手順で http://localhost:5000/volunteer のフォームをテストしてください。

### 5. ヘルスチェック

```bash
curl http://localhost:5000/health

# 出力例:
# {"status":"ok"}
```

### 6. ログ確認

```bash
# サーバーログをリアルタイムで表示
tail -f pcmakazee.log

# 出力例:
# 2026-03-09 XX:XX:XX,XXX - INFO - Email logged to email_log_20260309_XXXXXX.txt
# 2026-03-09 XX:XX:XX,XXX - INFO - Contact form submitted by 田中太郎 (tanaka@example.com)
```

## 本番環境へのデプロイ

### 推奨環境

- **ホスティング**:
  - Heroku
  - AWS (EC2, Lightsail)
  - Google Cloud Platform
  - さくらのレンタルサーバー
  など

- **ドメイン**: 自社ドメイン取得

### デプロイ手順（例：Heroku）

1. **Herokuアカウント作成**
   https://www.heroku.com から登録

2. **Procfile作成**
   ```
   web: python app.py
   ```

3. **runtime.txt作成**
   ```
   python-3.11.0
   ```

4. **デプロイ**
   ```bash
   heroku create pcmakazee-app
   heroku config:set USE_TEST_MODE=false
   heroku config:set SMTP_SERVER=your-smtp-server
   heroku config:set ADMIN_EMAIL=your-email@example.com
   git push heroku main
   ```

### セキュリティ対策

本番環境では以下の対策を実施してください:

- ✅ HTTPS（SSL/TLS）を有効化
- ✅ 環境変数で機密情報を管理
- ✅ ファイアウォール設定
- ✅ 定期的なセキュリティ更新
- ✅ ログの監視
- ✅ バックアップの取得

## トラブルシューティング

### サーバーが起動しない

**症状**: `ModuleNotFoundError: No module named 'flask'`

**対処法**:
```bash
pip install -r requirements.txt --break-system-packages
```

### メールが送信されない

**症状**: フォーム送信後、メール確認ログが作成されない

**確認事項**:
1. テストモードが有効か確認: `USE_TEST_MODE=true`
2. ログファイル `pcmakazee.log` を確認
3. ファイルパーミッションを確認

### ページが表示されない

**症状**: `404 Not Found` エラー

**対処法**:
1. HTMLファイルが存在することを確認
2. ファイル名の大文字小文字を確認
3. ファイルパーミッションを確認

## ライセンス

PCまかぜ - 2026

## サポート

ご質問やご要望がございましたら、以下までお問い合わせください。

- 📧 メール: info@pcmakazee.jp
- 📱 電話: 03-XXXX-XXXX
- 🕒 営業時間: 月～金 10:00-18:00

## 更新履歴

### v1.0.0 (2026年3月)
- 初版リリース
- 全6ページ実装
- お問い合わせフォーム機能
- ボランティア応募フォーム機能
- レスポンシブデザイン対応
