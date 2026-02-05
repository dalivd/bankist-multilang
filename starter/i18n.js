'use strict';

// 多语言翻译对象
const translations = {
  'en': {
    welcome: 'Log in to get started',
    currentBalance: 'Current balance',
    asOf: 'As of',
    in: 'In',
    out: 'Out',
    interest: 'Interest',
    sort: '↓ SORT',
    transferMoney: 'Transfer money',
    requestLoan: 'Request loan',
    closeAccount: 'Close account',
    transferTo: 'Transfer to',
    amount: 'Amount',
    confirmUser: 'Confirm user',
    confirmPIN: 'Confirm PIN',
    login: 'Login',
    user: 'user',
    pin: 'PIN',
    logoutTimer: 'You will be logged out in',
    movements: {
      deposit: 'deposit',
      withdrawal: 'withdrawal'
    }
  },
  'zh': {
    welcome: '登录以开始使用',
    currentBalance: '当前余额',
    asOf: '截至',
    in: '收入',
    out: '支出',
    interest: '利息',
    sort: '↓ 排序',
    transferMoney: '转账',
    requestLoan: '申请贷款',
    closeAccount: '关闭账户',
    transferTo: '转账给',
    amount: '金额',
    confirmUser: '确认用户',
    confirmPIN: '确认PIN码',
    login: '登录',
    user: '用户名',
    pin: 'PIN码',
    logoutTimer: '您将在',
    movements: {
      deposit: '存款',
      withdrawal: '取款'
    }
  }
};

// 当前语言
let currentLang = 'en';

// 设置语言
function setLanguage(lang) {
  currentLang = lang;
  updateTranslations();
  // 保存到本地存储
  localStorage.setItem('bankist-lang', lang);
}

// 更新页面翻译
function updateTranslations() {
  const t = translations[currentLang];
  
  // 导航栏
  document.querySelector('.welcome')?.textContent = t.welcome;
  document.querySelector('.login__input--user')?.placeholder = t.user;
  document.querySelector('.login__input--pin')?.placeholder = t.pin;
  
  // 余额部分
  document.querySelector('.balance__label')?.textContent = t.currentBalance;
  if (document.querySelector('.balance__date')) {
    const dateText = document.querySelector('.balance__date').innerHTML;
    const dateMatch = dateText.match(/(\d{2}\/\d{2}\/\d{4})/);
    if (dateMatch) {
      document.querySelector('.balance__date').innerHTML = `${t.asOf} <span class="date">${dateMatch[1]}</span>`;
    }
  }
  
  // 摘要部分
  document.querySelectorAll('.summary__label')[0]?.textContent = t.in;
  document.querySelectorAll('.summary__label')[1]?.textContent = t.out;
  document.querySelectorAll('.summary__label')[2]?.textContent = t.interest;
  document.querySelector('.btn--sort')?.textContent = t.sort;
  
  // 操作部分
  document.querySelector('.operation--transfer h2')?.textContent = t.transferMoney;
  document.querySelector('.operation--loan h2')?.textContent = t.requestLoan;
  document.querySelector('.operation--close h2')?.textContent = t.closeAccount;
  
  // 表单标签
  const formLabels = document.querySelectorAll('.form__label');
  if (formLabels.length >= 5) {
    formLabels[0].textContent = t.transferTo;
    formLabels[1].textContent = t.amount;
    formLabels[2].textContent = t.amount;
    formLabels[3].textContent = t.confirmUser;
    formLabels[4].textContent = t.confirmPIN;
  }
  
  // 登出计时器
  if (document.querySelector('.logout-timer')) {
    const timerText = document.querySelector('.timer')?.textContent || '05:00';
    document.querySelector('.logout-timer').innerHTML = `${t.logoutTimer} <span class="timer">${timerText}</span>`;
  }
  
  // 交易记录中的文字
  updateMovementTranslations();
}

// 更新交易记录翻译
function updateMovementTranslations() {
  const t = translations[currentLang];
  document.querySelectorAll('.movements__type').forEach(typeEl => {
    if (typeEl.classList.contains('movements__type--deposit')) {
      const numberMatch = typeEl.textContent.match(/(\d+)/);
      if (numberMatch) {
        typeEl.textContent = `${numberMatch[1]} ${t.movements.deposit}`;
      }
    } else if (typeEl.classList.contains('movements__type--withdrawal')) {
      const numberMatch = typeEl.textContent.match(/(\d+)/);
      if (numberMatch) {
        typeEl.textContent = `${numberMatch[1]} ${t.movements.withdrawal}`;
      }
    }
  });
}

// 初始化语言
function initLanguage() {
  const savedLang = localStorage.getItem('bankist-lang');
  if (savedLang && translations[savedLang]) {
    setLanguage(savedLang);
  } else {
    // 根据浏览器语言设置默认语言
    const browserLang = navigator.language.split('-')[0];
    if (translations[browserLang]) {
      setLanguage(browserLang);
    } else {
      setLanguage('en');
    }
  }
}

// 导出函数
window.i18n = {
  setLanguage,
  updateTranslations,
  initLanguage,
  currentLang
};