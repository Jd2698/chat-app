const username = localStorage.getItem('name');

if (!username) {
  window.location.replace('/');
  throw new Error('Username is required');
}

const lblStatusOnline = document.getElementById('status-online');
const lblStatusOffline = document.getElementById('status-offline');
const usersElement = document.querySelector('ul');

const form = document.querySelector('form');
const input = document.querySelector('input');
const chatElement = document.getElementById('chat');

const renderUsers = (users) => {
  usersElement.innerHTML = '';

  users.forEach((user) => {
    const liElement = document.createElement('li');
    liElement.innerText = user.name;
    usersElement.appendChild(liElement);
  });
};

const renderMessage = (payload) => {
  const { name, message } = payload;

  const divElement = document.createElement('div');
  divElement.classList.add('message');

  if (name != username) {
    divElement.classList.add('incoming');
  }

  divElement.innerHTML = `
    <small>${name}</small>
    <p>${message}</p>
  `;

  chatElement.appendChild(divElement);

  // scroll al final de los mensajes
  chatElement.scrollTop = chatElement.scrollHeight;
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = input.value;
  if (message.trim() == '') return;

  input.value = '';

  socket.emit('send-message', message);
});

const socket = io({
  auth: {
    name: username,
  },
});

socket.on('connect', () => {
  console.log('conectado');
  lblStatusOnline.classList.remove('hidden');
  lblStatusOffline.classList.add('hidden');
});

socket.on('disconnect', () => {
  console.log('desconectado');
  lblStatusOffline.classList.remove('hidden');
  lblStatusOnline.classList.add('hidden');
});

socket.on('on-clients-changed', (users) => {
  renderUsers(users);
});

socket.on('on-message', renderMessage);
