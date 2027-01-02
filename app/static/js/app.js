const tabs = [...document.querySelectorAll('.tab')];
const form = document.querySelector('#auth-form');
const confirmField = document.querySelector('#confirm-field');
const confirmInput = document.querySelector('#password-confirm');
const passwordInput = document.querySelector('#password');
const title = document.querySelector('#form-title');
const subtitle = document.querySelector('#form-subtitle');
const submitLabel = document.querySelector('#submit-label');
const message = document.querySelector('#form-message');
let mode = 'login';

function setMode(nextMode) {
  mode = nextMode;
  const registering = mode === 'register';
  tabs.forEach((tab, index) => {
    const active = (index === 1) === registering;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  document.querySelector('#auth-panel').setAttribute('aria-labelledby', registering ? 'register-tab' : 'login-tab');
  confirmField.hidden = !registering;
  confirmInput.required = registering;
  confirmInput.disabled = !registering;
  passwordInput.autocomplete = registering ? 'new-password' : 'current-password';
  title.textContent = registering ? 'Начнём общаться?' : 'С возвращением';
  subtitle.textContent = registering ? 'Создайте аккаунт за пару секунд' : 'Войдите, чтобы продолжить общение';
  submitLabel.textContent = registering ? 'Создать аккаунт' : 'Войти';
  form.action = registering ? '/auth/register' : '/auth/login';
  message.textContent = '';
  message.className = 'form-message';
  [confirmInput, passwordInput].forEach(input => input.removeAttribute('aria-invalid'));
}

tabs.forEach((tab, index) => tab.addEventListener('click', () => setMode(index === 0 ? 'login' : 'register')));

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';
  message.className = 'form-message';
  [confirmInput, passwordInput].forEach(input => input.removeAttribute('aria-invalid'));

  if (!form.reportValidity()) return;
  if (mode === 'register' && passwordInput.value !== confirmInput.value) {
    confirmInput.setAttribute('aria-invalid', 'true');
    message.textContent = 'Пароли не совпадают';
    confirmInput.focus();
    return;
  }

  const button = form.querySelector('.submit-button');
  button.disabled = true;
  submitLabel.textContent = 'Подождите…';
  const payload = new FormData(form);
  if (mode === 'register') payload.delete('password_confirm');

  try {
    const data = Object.fromEntries(payload.entries());
    const response = await fetch(form.action, { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json', Accept: 'application/json' } });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.detail || result.message || 'Не удалось выполнить запрос. Проверьте данные и попробуйте ещё раз.');
    message.className = 'form-message success';
    message.textContent = result.message || (mode === 'register' ? 'Аккаунт создан.' : 'Вы вошли.');
    if (result.access_token) localStorage.setItem('access_token', result.access_token);
    if (result.access_token || result.redirect) window.location.href = result.redirect || '/';
  } catch (error) {
    message.textContent = error.message || 'Не удалось связаться с сервером. Попробуйте ещё раз.';
  } finally {
    button.disabled = false;
    submitLabel.textContent = mode === 'register' ? 'Создать аккаунт' : 'Войти';
  }
});

window.websim?.screenshotReady?.();


document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => showTab(tab.database.tab));
});


function showTab(tabName) {
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.form').forEach(tab => tab.classList.remove('active'));

  document.querySelector(`.tab[data-tab="${tabName}"]`).classList.add('active');
  document.getElementById(`${tabName}Form`).classList.add('active')
}

const validateForm = fields => fields.every(field => field.trim() !== '');

// Функция для отправки запросов
const sendRequest = async (url, data) => {
    try {
      console.log(url, data);
        const response = await fetch(url, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.message || 'Операция выполнена успешно!');
            return result;
        } else {
            alert(result.message || 'Ошибка выполнения запроса!');
            return null;
        }
    } catch (error) {
        console.error("Ошибка:", error);
        alert('Произошла ошибка на сервере');
    }
};

// Функция для обработки формы
const handleFormSubmit = async (formType, url, fields) => {
    if (!validateForm(fields)) {
        alert('Пожалуйста, заполните все поля.');
        return;
    }

    const data = await sendRequest(url, formType === 'login'
        ? {email: fields[0], password: fields[1]}
        : {email: fields[0], password: fields[1], password_check: fields[2]});

    if (data && formType === 'login') {
        window.location.href = '/chat';
    }
};

// Обработка формы входа
document.getElementById('login-tab').addEventListener('click', async (event) => {
    event.preventDefault();

    const email = document.querySelector('#loginForm input[type="email"]').value;
    const password = document.querySelector('#loginForm input[type="password"]').value;

    await handleFormSubmit('login', 'login/', [email, password]);
});

// Обработка формы регистрации
document.getElementById('register-tab').addEventListener('click', async (event) => {
    event.preventDefault();

    const email = document.querySelector('#registerForm input[type="email"]').value;
    const password = document.querySelectorAll('#registerForm input[type="password"]')[0].value;
    const password_check = document.querySelectorAll('#registerForm input[type="password"]')[1].value;

    if (password !== password_check) {
        alert('Пароли не совпадают.');
        return;
    }

    await handleFormSubmit('register', 'register/', [email, password, password_check]);
});