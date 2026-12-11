function toggleMenu() {
  var menu = document.getElementById('navMenu');
  if (menu) {
    menu.classList.toggle('open');
  }
}

document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('feedback-form');
  if (!form) return;

  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var messageInput = document.getElementById('message');
  var msgEl = document.getElementById('form-message');

  var savedName = localStorage.getItem('userName');
  if (savedName && nameInput) {
    nameInput.value = savedName;
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var name = nameInput.value.trim();
    var email = emailInput.value.trim();
    var message = messageInput.value.trim();

    nameInput.classList.remove('invalid');
    emailInput.classList.remove('invalid');
    messageInput.classList.remove('invalid');
    msgEl.textContent = '';
    msgEl.className = 'form-message';

    if (name.length < 2) {
      nameInput.classList.add('invalid');
      msgEl.textContent = 'Имя должно содержать минимум 2 символа';
      msgEl.className = 'form-message error';
      nameInput.focus();
      return;
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      emailInput.classList.add('invalid');
      msgEl.textContent = 'Введите корректный email';
      msgEl.className = 'form-message error';
      emailInput.focus();
      return;
    }

    if (message.length < 10) {
      messageInput.classList.add('invalid');
      msgEl.textContent = 'Сообщение должно содержать минимум 10 символов';
      msgEl.className = 'form-message error';
      messageInput.focus();
      return;
    }

    localStorage.setItem('userName', name);
    localStorage.setItem('lastEmail', email);
    localStorage.setItem('lastMessage', message);
    localStorage.setItem('lastSubmitDate', new Date().toLocaleString('ru-RU'));

    msgEl.textContent = 'Спасибо, ' + name + '! Сообщение сохранено.';
    msgEl.className = 'form-message ok';
    emailInput.value = '';
    messageInput.value = '';
  });
});
function updateCountdown() {
  var now = new Date();
  var nextJuly = new Date(now.getFullYear(), 6, 1);
  if (now > nextJuly) {
    nextJuly = new Date(now.getFullYear() + 1, 6, 1);
  }
  var diff = nextJuly - now;
  var days = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  var el = document.getElementById('countdown');
  if (el) {
    if (days === 0 && hours === 0 && minutes === 0) {
      el.textContent = 'Сегодня крестный ход!';
    } else {
      el.textContent = days + ' дн. ' + hours + ' ч. ' + minutes + ' мин.';
    }
  }
}
updateCountdown();
setInterval(updateCountdown, 60000);