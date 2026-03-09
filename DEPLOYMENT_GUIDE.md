# PCまかぜ ホームページ - デプロイメントガイド

このドキュメントは、PCまかぜのホームページを本番環境にデプロイするための手順書です。

---

## 目次

1. [事前準備](#事前準備)
2. [環境構築](#環境構築)
3. [Herokuへのデプロイ](#herokuへのデプロイ)
4. [AWS Lightsailへのデプロイ](#aws-lightsailへのデプロイ)
5. [セキュリティ設定](#セキュリティ設定)
6. [本番環境の確認](#本番環境の確認)
7. [トラブルシューティング](#トラブルシューティング)

---

## 事前準備

### 1. ドメイン取得

ホームページを公開するためのドメインを取得してください。

**推奨されるドメイン**:
- `pcmakazee.jp`
- `pcmakazee.com`

**ドメイン取得サービス**:
- Google Domains
- お名前.com
- ムームードメイン
- さくらインターネット

### 2. SSL証明書

HTTPS（暗号化通信）を有効化するためのSSL証明書を取得してください。

**オプション**:
- **無料**: Let's Encrypt
- **有料**: DigiCert, GlobalSign など

### 3. メールサーバー設定

フォーム送信時に確認メールを送信するためのSMTPサーバーを用意してください。

**オプション**:
- SendGrid（推奨）
- Mailgun
- Amazon SES
- Gmail SMTP（本番環境では非推奨）

### 4. ホスティングサービス選択

以下から適切なホスティングサービスを選択してください。

| サービス | 料金 | 推奨度 | 難易度 |
|---------|------|--------|--------|
| Heroku | 無料～ | ⭐⭐⭐⭐⭐ | 簡単 |
| AWS Lightsail | $3.5~/月 | ⭐⭐⭐⭐ | 中程度 |
| Google Cloud | 無料枠あり | ⭐⭐⭐⭐ | 中程度 |
| さくらのレンタルサーバー | $5.5~/月 | ⭐⭐⭐ | 中程度 |

---

## 環境構築

### 1. ローカルでの最終確認

```bash
cd pcmakazee

# サーバー起動
python3 simple_server.py

# ブラウザでアクセス
# http://localhost:5000
```

### 2. ファイル一覧の確認

本番環境にアップロードするファイル:

```
pcmakazee/
├── index.html              ← 必須
├── about.html              ← 必須
├── services.html           ← 必須
├── volunteer.html          ← 必須
├── contact.html            ← 必須
├── privacy.html            ← 必須
├── css/
│   └── style.css           ← 必須
├── js/
│   └── script.js           ← 必須
├── simple_server.py        ← 必須（Python環境の場合）
├── requirements.txt        ← 不要（必要ないため削除可）
├── README.md               ← オプション（参考用）
└── TEST_REPORT.md          ← オプション（参考用）
```

---

## Herokuへのデプロイ

### 1. Herokuアカウント作成

https://www.heroku.com にアクセスして、アカウントを作成します。

### 2. Heroku CLIのインストール

```bash
# Mac
brew tap heroku/brew && brew install heroku

# Windows/Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

### 3. Herokuにログイン

```bash
heroku login

# ブラウザが開き、ログインプロンプトが表示されます
```

### 4. Procfile作成

プロジェクトルートに `Procfile` を作成（拡張子なし）:

```
web: python3 simple_server.py
```

### 5. runtime.txtの確認

プロジェクトルートに `runtime.txt` がある場合は確認:

```
python-3.11.0
```

（ない場合は作成してください）

### 6. Herokuアプリ作成

```bash
heroku create pcmakazee-app

# または自動生成させる
heroku create
```

### 7. 環境変数設定

```bash
# メールサーバー設定
heroku config:set USE_TEST_MODE=false
heroku config:set SMTP_SERVER=smtp.sendgrid.net
heroku config:set SMTP_PORT=587
heroku config:set ADMIN_EMAIL=your-email@example.com
```

### 8. デプロイ

```bash
# Gitを初期化（初回のみ）
git init
git add .
git commit -m "Initial commit"

# Herokuにデプロイ
git push heroku main

# または master の場合
git push heroku master
```

### 9. カスタムドメイン設定

```bash
# ドメインを追加
heroku domains:add pcmakazee.jp

# DNS設定を確認
heroku domains
```

Herokuから提示されるDNS情報をドメイン取得サービスに設定してください。

### 10. HTTPS有効化

```bash
# 自動でLet's Encryptの証明書が設定されます
# （Herokuが自動で管理）
```

### 11. 動作確認

```bash
# ログを確認
heroku logs --tail

# ブラウザでアクセス
# https://pcmakazee.jp
```

---

## AWS Lightsailへのデプロイ

### 1. AWS Lightsail インスタンス作成

1. AWS コンソールにログイン
2. Lightsail を選択
3. 「インスタンスを作成」をクリック
4. **OS**: Ubuntu 22.04 を選択
5. インスタンスプランを選択（$3.5~/月推奨）
6. インスタンス名: `pcmakazee` とする
7. 「インスタンスを作成」をクリック

### 2. インスタンスに接続

SSH キーペアをダウンロードしてインスタンスに接続:

```bash
ssh -i key.pem ubuntu@your-instance-ip
```

### 3. 必要なソフトウェアのインストール

```bash
# システム更新
sudo apt update
sudo apt upgrade -y

# Pythonインストール
sudo apt install -y python3 python3-pip

# Git インストール
sudo apt install -y git

# Nginxインストール（リバースプロキシ用）
sudo apt install -y nginx

# Supervisorインストール（プロセス管理用）
sudo apt install -y supervisor
```

### 4. アプリケーションのアップロード

```bash
# ホームディレクトリに pcmakazee ディレクトリを作成
sudo mkdir -p /var/www/pcmakazee
cd /var/www/pcmakazee

# ファイルをコピー（SCPまたはGit）
# または
git clone https://github.com/your-repo/pcmakazee.git
```

### 5. 環境変数設定

```bash
# 環境変数ファイルを作成
sudo nano /var/www/pcmakazee/.env

# 以下を追加:
USE_TEST_MODE=false
SMTP_SERVER=smtp.sendgrid.net
SMTP_PORT=587
ADMIN_EMAIL=your-email@example.com
FLASK_DEBUG=false
PORT=8000
```

### 6. Supervisorの設定

```bash
# 設定ファイルを作成
sudo nano /etc/supervisor/conf.d/pcmakazee.conf

# 以下を追加:
```

```ini
[program:pcmakazee]
directory = /var/www/pcmakazee
command = python3 simple_server.py
user = ubuntu
autostart = true
autorestart = true
redirect_stderr = true
stdout_logfile = /var/log/pcmakazee.log
environment =
    USE_TEST_MODE=false,
    ADMIN_EMAIL=your-email@example.com,
    PORT=8000
```

```bash
# Supervisorを再起動
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start pcmakazee
```

### 7. Nginxの設定

```bash
# 設定ファイルを作成
sudo nano /etc/nginx/sites-available/pcmakazee

# 以下を追加:
```

```nginx
server {
    listen 80;
    server_name pcmakazee.jp;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# シンボリックリンクを作成
sudo ln -s /etc/nginx/sites-available/pcmakazee /etc/nginx/sites-enabled/

# Nginxテスト
sudo nginx -t

# Nginxを再起動
sudo systemctl restart nginx
```

### 8. SSL証明書設定（Let's Encrypt）

```bash
# Certbot のインストール
sudo apt install -y certbot python3-certbot-nginx

# SSL証明書取得
sudo certbot certonly --nginx -d pcmakazee.jp

# Nginx設定を更新
sudo certbot --nginx -d pcmakazee.jp
```

### 9. ファイアウォール設定

```bash
# AWS Lightsail コンソールで以下を開放:
# - HTTP (80)
# - HTTPS (443)
```

### 10. 動作確認

```bash
# ステータス確認
sudo supervisorctl status

# ログ確認
tail -f /var/log/pcmakazee.log

# ブラウザでアクセス
# https://pcmakazee.jp
```

---

## セキュリティ設定

### 1. HTTPS の有効化

```bash
# Heroku/AWS の場合、自動で有効化されます
# HTTPSアクセスの確認:
https://pcmakazee.jp
```

### 2. ファイアウォール設定

**許可するポート**:
- 80（HTTP）
- 443（HTTPS）

**制限されるべきポート**:
- 22（SSH）: 信頼できるIPアドレスのみ
- その他: すべて拒否

### 3. メール送信設定（SendGrid推奨）

SendGridを使用する場合:

```bash
# Heroku:
heroku config:set SENDGRID_API_KEY=your-api-key

# AWS/自社サーバー:
export SENDGRID_API_KEY=your-api-key
```

simple_server.pyを編集して、SendGrid連携を設定:

```python
# SMTPサーバー設定
SMTP_SERVER = "smtp.sendgrid.net"
SMTP_PORT = 587
SMTP_USERNAME = "apikey"
SMTP_PASSWORD = os.environ.get('SENDGRID_API_KEY')
```

### 4. ログ監視

**Heroku**:
```bash
heroku logs --tail
```

**AWS Lightsail**:
```bash
tail -f /var/log/pcmakazee.log
```

### 5. バックアップ設定

定期的にバックアップを取得してください。

**Heroku**:
- 自動バックアップあり

**AWS Lightsail**:
```bash
# スナップショット作成
# AWS コンソール > Lightsail > スナップショット
```

---

## 本番環境の確認

### チェックリスト

デプロイ完了後、以下を確認してください:

- [ ] ホームページがHTTPSで表示される
- [ ] 全ページにアクセス可能
- [ ] お問い合わせフォームで送信可能
- [ ] ボランティア応募フォームで送信可能
- [ ] メール送信機能が動作
- [ ] ブラウザキャッシュ無視でアクセス（Ctrl+Shift+R）
- [ ] スマートフォンでも表示確認
- [ ] ページ読み込み時間が3秒以内
- [ ] SEO対策（メタタグなど）の確認

### テスト送信

```bash
# Heroku
heroku config

# ブラウザでテスト送信
# https://pcmakazee.jp/contact
```

---

## トラブルシューティング

### Heroku: "Permission denied" エラー

```bash
# Procfileの存在確認
ls -la Procfile

# ファイル名が正確であることを確認（大文字小文字）
```

### Heroku: Python version不一致

```bash
# 確認
cat runtime.txt

# 更新
echo "python-3.11.0" > runtime.txt
```

### AWS: ポート接続エラー

```bash
# セキュリティグループの確認
# AWS コンソール > Lightsail > インスタンス > ネットワーク

# ファイアウォールルール確認
sudo ufw status
```

### メール送信失敗

```bash
# ログ確認
# Heroku: heroku logs --tail
# AWS: tail -f /var/log/pcmakazee.log

# SMTP設定確認
# テストメール送信で確認
```

### ページが見つからない（404）

```bash
# ファイル配置確認
# HTMLファイルが index.html 等の正確な名前であること
# css/, js/ ディレクトリが存在すること

# URLの確認
# パスが正確であること（大文字小文字）
```

---

## サポート

問題が発生した場合は、以下を確認してください:

1. README.md - プロジェクト概要
2. TEST_REPORT.md - テスト結果
3. サーバーログ - エラーメッセージ

---

## 次のステップ

本番環境公開後:

1. ✅ Google Search Console に登録
2. ✅ Google Analytics 設定
3. ✅ SNS連携（Facebook等）
4. ✅ メール受け取りテスト
5. ✅ 定期的なバックアップ
6. ✅ セキュリティアップデートの確認
7. ✅ ページ閲覧数・問い合わせ件数の確認

---

**最終確認日**: 2026年3月9日

