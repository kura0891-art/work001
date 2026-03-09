#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
PCまかぜ ホームページバックエンド
Flask を使用した簡単なメール送信サーバー
"""

from flask import Flask, render_template, request, jsonify, send_from_directory
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import logging
import os
from datetime import datetime
from pathlib import Path

# ===========================
# Flask アプリケーション設定
# ===========================

app = Flask(__name__, static_folder='.', static_url_path='')

# ロギング設定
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

# メール送信設定（本番環境では環境変数で設定してください）
SMTP_SERVER = os.environ.get('SMTP_SERVER', 'localhost')
SMTP_PORT = int(os.environ.get('SMTP_PORT', '25'))
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'info@pcmakazee.jp')

# テスト用の簡易メール送信（実際の環境では適切なSMTPサーバーを使用してください）
USE_TEST_MODE = os.environ.get('USE_TEST_MODE', 'true').lower() == 'true'

# ===========================
# ユーティリティ関数
# ===========================

def is_valid_email(email):
    """メールアドレスの基本的なバリデーション"""
    import re
    pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
    return re.match(pattern, email) is not None


def sanitize_input(text):
    """入力値のサニタイズ（XSS対策）"""
    if not isinstance(text, str):
        return ''
    # HTMLタグを削除
    text = text.replace('<', '&lt;').replace('>', '&gt;')
    return text.strip()


def send_email(to_email, subject, body_text, body_html=None):
    """
    メール送信関数

    Args:
        to_email (str): 送信先メールアドレス
        subject (str): メール件名
        body_text (str): テキスト本文
        body_html (str): HTML本文（オプション）

    Returns:
        bool: 送信成功時はTrue、失敗時はFalse
    """
    try:
        # テストモードの場合はファイルに出力
        if USE_TEST_MODE:
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            filename = f'email_log_{timestamp}.txt'
            with open(filename, 'w', encoding='utf-8') as f:
                f.write(f"To: {to_email}\n")
                f.write(f"Subject: {subject}\n")
                f.write(f"Date: {datetime.now()}\n")
                f.write(f"\n{body_text}\n")
            logger.info(f"Email logged to {filename}")
            return True

        # 本番環境: SMTP経由でメール送信
        msg = MIMEMultipart('alternative')
        msg['From'] = ADMIN_EMAIL
        msg['To'] = to_email
        msg['Subject'] = subject

        # テキスト版を追加
        msg.attach(MIMEText(body_text, 'plain', 'utf-8'))

        # HTML版を追加（指定されている場合）
        if body_html:
            msg.attach(MIMEText(body_html, 'html', 'utf-8'))

        # メール送信
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.send_message(msg)

        logger.info(f"Email sent successfully to {to_email}")
        return True

    except Exception as e:
        logger.error(f"Failed to send email to {to_email}: {str(e)}")
        return False


# ===========================
# ルート（ページ表示）
# ===========================

@app.route('/')
def index():
    """ホームページ"""
    return send_from_directory('.', 'index.html')


@app.route('/<page>')
def page(page):
    """その他のページ"""
    filename = f'{page}.html'
    if os.path.exists(filename):
        return send_from_directory('.', filename)
    return "ページが見つかりません", 404


@app.route('/css/<path:filename>')
def css(filename):
    """CSSファイル"""
    return send_from_directory('css', filename)


@app.route('/js/<path:filename>')
def js(filename):
    """JavaScriptファイル"""
    return send_from_directory('js', filename)


# ===========================
# API エンドポイント
# ===========================

@app.route('/api/contact', methods=['POST'])
def handle_contact():
    """
    お問い合わせフォーム処理

    Expected form data:
        - name: お名前
        - email: メールアドレス
        - phone: 電話番号（オプション）
        - message: お問い合わせ内容
    """
    try:
        # フォームデータ取得
        name = sanitize_input(request.form.get('name', ''))
        email = sanitize_input(request.form.get('email', ''))
        phone = sanitize_input(request.form.get('phone', ''))
        message = sanitize_input(request.form.get('message', ''))

        # バリデーション
        if not name:
            return jsonify({'success': False, 'error': 'お名前を入力してください'}), 400

        if not email or not is_valid_email(email):
            return jsonify({'success': False, 'error': '正しいメールアドレスを入力してください'}), 400

        if not message:
            return jsonify({'success': False, 'error': 'お問い合わせ内容を入力してください'}), 400

        # メール本文（管理者向け）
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

        # メール本文（ユーザー向け）
        user_subject = "PCまかぜ - お問い合わせを受け付けました"
        user_body = f"""{name} 様

いつもPCまかぜをご利用いただきありがとうございます。

本メールは、お問い合わせフォームを通じてご送信いただいた内容を確認いたしました。

【ご送信内容】
お名前: {name}
メールアドレス: {email}
送信日時: {datetime.now().strftime('%Y年%m月%d日 %H:%M:%S')}

ご連絡いただいた内容について、2営業日以内にお返事させていただきます。
お待たせして申し訳ございませんが、よろしくお願いいたします。

ご不明な点やお急ぎの場合は、
電話: 03-XXXX-XXXX
営業時間: 月～金 10:00-18:00

までお気軽にお問い合わせください。

---
PCまかぜ 一同
"""

        # メール送信
        admin_success = send_email(ADMIN_EMAIL, admin_subject, admin_body)
        user_success = send_email(email, user_subject, user_body)

        if admin_success and user_success:
            logger.info(f"Contact form submitted by {name} ({email})")
            return jsonify({
                'success': True,
                'message': 'ご送信ありがとうございました。\nお返事までしばらくお待ちください。'
            })
        else:
            logger.warning(f"Failed to send confirmation emails for {name} ({email})")
            return jsonify({
                'success': True,
                'message': 'ご送信ありがとうございました。\nお返事までしばらくお待ちください。'
            })

    except Exception as e:
        logger.error(f"Error in contact form: {str(e)}")
        return jsonify({'success': False, 'error': 'エラーが発生しました'}), 500


@app.route('/api/volunteer', methods=['POST'])
def handle_volunteer():
    """
    ボランティア申し込みフォーム処理

    Expected form data:
        - name: お名前
        - email: メールアドレス
        - phone: 電話番号
        - experience: ボランティア経験
    """
    try:
        # フォームデータ取得
        name = sanitize_input(request.form.get('name', ''))
        email = sanitize_input(request.form.get('email', ''))
        phone = sanitize_input(request.form.get('phone', ''))
        experience = sanitize_input(request.form.get('experience', ''))

        # バリデーション
        if not name or not email or not phone:
            return jsonify({'success': False, 'error': '必須項目を入力してください'}), 400

        if not is_valid_email(email):
            return jsonify({'success': False, 'error': '正しいメールアドレスを入力してください'}), 400

        # メール本文（管理者向け）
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

        # メール本文（ユーザー向け）
        user_subject = "PCまかぜ - ボランティア応募を受け付けました"
        user_body = f"""{name} 様

PCまかぜへのボランティア応募をいただき、ありがとうございます。

本メールは、ボランティア応募フォームを通じてご送信いただいた内容を確認いたしました。

【ご応募内容】
お名前: {name}
メールアドレス: {email}
電話番号: {phone}
応募日時: {datetime.now().strftime('%Y年%m月%d日 %H:%M:%S')}

ご応募いただいた内容を確認させていただき、
詳しい説明や面談のご日程についてご連絡させていただきます。
3営業日以内にお返事いたしますので、お待たせして申し訳ございませんがよろしくお願いいたします。

ご不明な点やお急ぎの場合は、
電話: 03-XXXX-XXXX
営業時間: 月～金 10:00-18:00

までお気軽にお問い合わせください。

---
PCまかぜ 一同
"""

        # メール送信
        admin_success = send_email(ADMIN_EMAIL, admin_subject, admin_body)
        user_success = send_email(email, user_subject, user_body)

        if admin_success and user_success:
            logger.info(f"Volunteer application submitted by {name} ({email})")
            return jsonify({
                'success': True,
                'message': 'ご応募ありがとうございました。\nお返事までしばらくお待ちください。'
            })
        else:
            logger.warning(f"Failed to send confirmation emails for volunteer {name} ({email})")
            return jsonify({
                'success': True,
                'message': 'ご応募ありがとうございました。\nお返事までしばらくお待ちください。'
            })

    except Exception as e:
        logger.error(f"Error in volunteer form: {str(e)}")
        return jsonify({'success': False, 'error': 'エラーが発生しました'}), 500


@app.route('/health', methods=['GET'])
def health_check():
    """ヘルスチェックエンドポイント"""
    return jsonify({'status': 'ok'}), 200


# ===========================
# エラーハンドラー
# ===========================

@app.errorhandler(404)
def not_found(error):
    """404エラーハンドラー"""
    logger.warning(f"404 error: {request.path}")
    return "ページが見つかりません", 404


@app.errorhandler(500)
def server_error(error):
    """500エラーハンドラー"""
    logger.error(f"500 error: {str(error)}")
    return "サーバーエラーが発生しました", 500


# ===========================
# メイン処理
# ===========================

if __name__ == '__main__':
    # アプリケーション情報をログに出力
    logger.info("=" * 50)
    logger.info("PCまかぜ ホームページサーバー")
    logger.info("=" * 50)
    logger.info(f"SMTP Server: {SMTP_SERVER}:{SMTP_PORT}")
    logger.info(f"Admin Email: {ADMIN_EMAIL}")
    logger.info(f"Test Mode: {'ON' if USE_TEST_MODE else 'OFF'}")
    logger.info("=" * 50)

    # Flaskアプリを起動
    # development: debug=True, reloader=True
    # production: debug=False
    debug_mode = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    port = int(os.environ.get('PORT', 5000))

    logger.info(f"Starting server on http://localhost:{port}")
    logger.info(f"Debug mode: {'ON' if debug_mode else 'OFF'}")

    app.run(
        host='0.0.0.0',
        port=port,
        debug=debug_mode,
        use_reloader=debug_mode
    )
