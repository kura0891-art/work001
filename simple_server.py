#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
PCまかぜ ホームページ - シンプルHTTPサーバー
Python標準ライブラリのみを使用
"""

import http.server
import socketserver
import json
import logging
import os
import re
from datetime import datetime
from urllib.parse import parse_qs
from pathlib import Path

# ===========================
# ロギング設定
# ===========================

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('pcmakazee.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

# ===========================
# 設定値
# ===========================

PORT = int(os.environ.get('PORT', 5000))
USE_TEST_MODE = os.environ.get('USE_TEST_MODE', 'true').lower() == 'true'

# ===========================
# ユーティリティ関数
# ===========================

def is_valid_email(email):
    """メールアドレスの基本的なバリデーション"""
    pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    return re.match(pattern, email) is not None


def sanitize_input(text):
    """入力値のサニタイズ（XSS対策）"""
    if not isinstance(text, str):
        return ''
    text = text.replace('<', '&lt;').replace('>', '&gt;')
    return text.strip()


def save_email_log(recipient, subject, body):
    """メールをログファイルに保存"""
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S_%f')[:-3]
    filename = f'email_log_{timestamp}.txt'
    try:
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(f"To: {recipient}\n")
            f.write(f"Subject: {subject}\n")
            f.write(f"Date: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
            f.write(f"\n{body}\n")
        logger.info(f"✅ Email logged to {filename}")
        return True
    except Exception as e:
        logger.error(f"❌ Failed to save email log: {str(e)}")
        return False


# ===========================
# カスタムHTTPRequestHandler
# ===========================

class PCMakazeeHandler(http.server.SimpleHTTPRequestHandler):
    """PCまかぜ用のカスタムHTTPハンドラー"""

    def do_GET(self):
        """GETリクエスト処理"""
        # パスをクリーンアップ
        path = self.path.strip('/')

        # ルートまたはHTMLファイル
        if not path or path.endswith('.html'):
            if not path:
                path = 'index.html'
            filepath = path

            if os.path.exists(filepath):
                self.send_file(filepath, 'text/html; charset=utf-8')
            else:
                self.send_404()
            return

        # 静的ファイル（CSS、JS等）
        if os.path.exists(path):
            content_type = self.get_content_type(path)
            self.send_file(path, content_type)
            return

        # ヘルスチェック
        if path == 'health':
            self.send_json({'status': 'ok'})
            return

        # 404
        self.send_404()

    def do_POST(self):
        """POSTリクエスト処理"""
        path = self.path.strip('/')

        # お問い合わせフォーム処理
        if path == 'api/contact':
            self.handle_contact_form()
            return

        # ボランティア申し込みフォーム処理
        if path == 'api/volunteer':
            self.handle_volunteer_form()
            return

        # 404
        self.send_404()

    def handle_contact_form(self):
        """お問い合わせフォーム処理"""
        try:
            # フォームデータ取得
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length).decode('utf-8')
            params = parse_qs(body)

            def get_form_value(key):
                values = params.get(key, [''])
                return sanitize_input(values[0]) if values else ''

            name = get_form_value('name')
            email = get_form_value('email')
            phone = get_form_value('phone')
            message = get_form_value('message')

            # バリデーション
            if not name:
                self.send_json({'success': False, 'error': 'お名前を入力してください'}, 400)
                return

            if not email or not is_valid_email(email):
                self.send_json({'success': False, 'error': '正しいメールアドレスを入力してください'}, 400)
                return

            if not message:
                self.send_json({'success': False, 'error': 'お問い合わせ内容を入力してください'}, 400)
                return

            # 管理者向けメール本文
            admin_subject = f"[PCまかぜ] お問い合わせ: {name}さんより"
            admin_body = f"""
新しいお問い合わせを受け付けました。

【送信者情報】
お名前: {name}
メールアドレス: {email}
電話番号: {phone if phone else '未記入'}
送信日時: {datetime.now().strftime('%Y年%m月%d日 %H:%M:%S')}

【お問い合わせ内容】
{message}

---
このメールは自動送信です。
"""

            # ユーザー向けメール本文
            user_subject = "PCまかぜ - お問い合わせを受け付けました"
            user_body = f"""{name} 様

いつもPCまかぜをご利用いただきありがとうございます。

本メールは、お問い合わせフォームを通じてご送信いただいた内容を確認いたしました。

ご連絡いただいた内容について、2営業日以内にお返事させていただきます。
お待たせして申し訳ございませんが、よろしくお願いいたします。

---
PCまかぜ 一同
"""

            # メールを記録
            save_email_log('info@pcmakazee.jp', admin_subject, admin_body)
            save_email_log(email, user_subject, user_body)

            logger.info(f"✅ Contact form submitted by {name} ({email})")

            self.send_json({
                'success': True,
                'message': 'ご送信ありがとうございました。\nお返事までしばらくお待ちください。'
            })

        except Exception as e:
            logger.error(f"❌ Error in contact form: {str(e)}")
            self.send_json({'success': False, 'error': 'エラーが発生しました'}, 500)

    def handle_volunteer_form(self):
        """ボランティア申し込みフォーム処理"""
        try:
            # フォームデータ取得
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length).decode('utf-8')
            params = parse_qs(body)

            def get_form_value(key):
                values = params.get(key, [''])
                return sanitize_input(values[0]) if values else ''

            name = get_form_value('name')
            email = get_form_value('email')
            phone = get_form_value('phone')
            experience = get_form_value('experience')

            # バリデーション
            if not name or not email or not phone:
                self.send_json({'success': False, 'error': '必須項目を入力してください'}, 400)
                return

            if not is_valid_email(email):
                self.send_json({'success': False, 'error': '正しいメールアドレスを入力してください'}, 400)
                return

            # 管理者向けメール本文
            admin_subject = f"[PCまかぜ] ボランティア応募: {name}さんより"
            admin_body = f"""
新しいボランティア応募を受け付けました。

【応募者情報】
お名前: {name}
メールアドレス: {email}
電話番号: {phone}
ボランティア経験: {experience if experience else '未記入'}
応募日時: {datetime.now().strftime('%Y年%m月%d日 %H:%M:%S')}

---
このメールは自動送信です。
"""

            # ユーザー向けメール本文
            user_subject = "PCまかぜ - ボランティア応募を受け付けました"
            user_body = f"""{name} 様

PCまかぜへのボランティア応募をいただき、ありがとうございます。

本メールは、ボランティア応募フォームを通じてご送信いただいた内容を確認いたしました。

ご応募いただいた内容を確認させていただき、
詳しい説明や面談のご日程についてご連絡させていただきます。
3営業日以内にお返事いたしますので、よろしくお願いいたします。

---
PCまかぜ 一同
"""

            # メールを記録
            save_email_log('info@pcmakazee.jp', admin_subject, admin_body)
            save_email_log(email, user_subject, user_body)

            logger.info(f"✅ Volunteer application submitted by {name} ({email})")

            self.send_json({
                'success': True,
                'message': 'ご応募ありがとうございました。\nお返事までしばらくお待ちください。'
            })

        except Exception as e:
            logger.error(f"❌ Error in volunteer form: {str(e)}")
            self.send_json({'success': False, 'error': 'エラーが発生しました'}, 500)

    def send_file(self, filepath, content_type):
        """ファイルを送信"""
        try:
            with open(filepath, 'rb') as f:
                content = f.read()
            self.send_response(200)
            self.send_header('Content-type', content_type)
            self.send_header('Content-Length', len(content))
            self.end_headers()
            self.wfile.write(content)
        except Exception as e:
            logger.error(f"❌ Error serving file {filepath}: {str(e)}")
            self.send_404()

    def send_json(self, data, status_code=200):
        """JSONレスポンスを送信"""
        response = json.dumps(data, ensure_ascii=False)
        self.send_response(status_code)
        self.send_header('Content-type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', len(response.encode('utf-8')))
        self.end_headers()
        self.wfile.write(response.encode('utf-8'))

    def send_404(self):
        """404レスポンスを送信"""
        self.send_response(404)
        self.send_header('Content-type', 'text/plain; charset=utf-8')
        self.end_headers()
        self.wfile.write('ページが見つかりません'.encode('utf-8'))

    def get_content_type(self, filepath):
        """ファイル拡張子からコンテンツタイプを判定"""
        if filepath.endswith('.css'):
            return 'text/css; charset=utf-8'
        elif filepath.endswith('.js'):
            return 'text/javascript; charset=utf-8'
        elif filepath.endswith('.html'):
            return 'text/html; charset=utf-8'
        elif filepath.endswith('.json'):
            return 'application/json; charset=utf-8'
        elif filepath.endswith('.png'):
            return 'image/png'
        elif filepath.endswith('.jpg') or filepath.endswith('.jpeg'):
            return 'image/jpeg'
        elif filepath.endswith('.gif'):
            return 'image/gif'
        elif filepath.endswith('.svg'):
            return 'image/svg+xml'
        else:
            return 'text/plain; charset=utf-8'

    def log_message(self, format, *args):
        """ログ出力をカスタマイズ"""
        logger.info(f"{self.client_address[0]} - {format % args}")


# ===========================
# メイン処理
# ===========================

if __name__ == '__main__':
    # アプリケーション情報をログに出力
    logger.info("=" * 60)
    logger.info("PCまかぜ ホームページサーバー")
    logger.info("=" * 60)
    logger.info(f"ポート: {PORT}")
    logger.info(f"テストモード: {'ON（メールはファイルに出力）' if USE_TEST_MODE else 'OFF'}")
    logger.info(f"URL: http://localhost:{PORT}")
    logger.info("=" * 60)
    logger.info("サーバーを起動しています...")
    logger.info("終了するには Ctrl+C を押してください")
    logger.info("=" * 60)

    # HTTPサーバーを起動
    with socketserver.TCPServer(("", PORT), PCMakazeeHandler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            logger.info("\n\nサーバーを停止しました")
