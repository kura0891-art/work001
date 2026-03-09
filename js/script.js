// ===================================
// PCまかぜ ホームページ JavaScript
// フォーム処理とインタラクティブ機能
// ===================================

document.addEventListener('DOMContentLoaded', function() {
  // フォーム送信イベント（お問い合わせフォーム）
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }

  // フォーム送信イベント（ボランティア申し込みフォーム）
  const volunteerForm = document.getElementById('volunteerForm');
  if (volunteerForm) {
    volunteerForm.addEventListener('submit', handleVolunteerSubmit);
  }

  // スムーズなスクロール
  setupSmoothScroll();

  // ナビゲーション自動ハイライト
  updateActiveNav();
});

// ====================
// フォーム処理関数
// ====================

// お問い合わせフォーム送信処理
function handleContactSubmit(e) {
  e.preventDefault();

  const formData = new FormData(this);
  const name = formData.get('name');
  const email = formData.get('email');
  const phone = formData.get('phone');
  const message = formData.get('message');

  // バリデーション
  if (!name.trim()) {
    alert('お名前を入力してください。');
    return;
  }
  if (!email.trim() || !isValidEmail(email)) {
    alert('正しいメールアドレスを入力してください。');
    return;
  }
  if (!message.trim()) {
    alert('お問い合わせ内容を入力してください。');
    return;
  }

  // サーバーに送信
  sendForm('contact', formData);
}

// ボランティア申し込みフォーム送信処理
function handleVolunteerSubmit(e) {
  e.preventDefault();

  const formData = new FormData(this);
  const name = formData.get('name');
  const email = formData.get('email');
  const phone = formData.get('phone');
  const experience = formData.get('experience');

  // バリデーション
  if (!name.trim()) {
    alert('お名前を入力してください。');
    return;
  }
  if (!email.trim() || !isValidEmail(email)) {
    alert('正しいメールアドレスを入力してください。');
    return;
  }
  if (!phone.trim()) {
    alert('電話番号を入力してください。');
    return;
  }

  // サーバーに送信
  sendForm('volunteer', formData);
}

// フォーム送信
function sendForm(formType, formData) {
  // ローディング状態を表示
  const submitBtn = event.target.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = '送信中...';
  submitBtn.disabled = true;

  fetch('/api/' + formType, {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      alert('ありがとうございました。\n' + data.message);
      event.target.reset();
    } else {
      alert('エラーが発生しました。\n' + (data.error || 'もう一度お試しください。'));
    }
  })
  .catch(error => {
    console.error('Error:', error);
    alert('通信エラーが発生しました。\nお手数ですがもう一度お試しください。');
  })
  .finally(() => {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  });
}

// ====================
// ユーティリティ関数
// ====================

// メールアドレスバリデーション
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// スムーズなスクロール
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

// ナビゲーション自動ハイライト
function updateActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.style.backgroundColor = '#1f4e78';
    }
  });
}

// ページのスクロールボタン（長いページ用）
window.addEventListener('scroll', function() {
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (scrollBtn) {
    if (window.pageYOffset > 300) {
      scrollBtn.style.display = 'block';
    } else {
      scrollBtn.style.display = 'none';
    }
  }
});

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ページ読み込み完了表示
console.log('PCまかぜ ホームページ - 読み込み完了');
