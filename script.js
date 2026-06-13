const API_URL = 'https://jsonplaceholder.typicode.com/users';

const userGrid = document.getElementById('userGrid');
const statusBox = document.getElementById('status');
const searchInput = document.getElementById('searchInput');

let users = [];

function setStatus(message, type = 'loading') {
  statusBox.textContent = message;
  statusBox.className = `status ${type}`;
}

function hideStatus() {
  statusBox.className = 'status hidden';
}

function getInitials(name) {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function renderUsers(userList) {
  userGrid.innerHTML = '';

  if (userList.length === 0) {
    setStatus('No users found. Try another search keyword.', 'empty');
    return;
  }

  hideStatus();

  userList.forEach(user => {
    const card = document.createElement('article');
    card.className = 'user-card';

    card.innerHTML = `
      <div class="avatar">${getInitials(user.name)}</div>
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> <a href="mailto:${user.email}">${user.email}</a></p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>City:</strong> ${user.address.city}</p>
      <p><strong>Company:</strong> ${user.company.name}</p>
      <p><strong>Website:</strong> <a href="https://${user.website}" target="_blank" rel="noopener">${user.website}</a></p>
    `;

    userGrid.appendChild(card);
  });
}

function filterUsers(keyword) {
  const query = keyword.toLowerCase().trim();

  const filteredUsers = users.filter(user => {
    return (
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.address.city.toLowerCase().includes(query) ||
      user.company.name.toLowerCase().includes(query)
    );
  });

  renderUsers(filteredUsers);
}

async function fetchUsers() {
  try {
    setStatus('Loading users from API...', 'loading');

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Failed to fetch user data');
    }

    users = await response.json();
    renderUsers(users);
  } catch (error) {
    userGrid.innerHTML = '';
    setStatus('Something went wrong while loading data. Please check your internet connection and try again.', 'error');
    console.error(error);
  }
}

searchInput.addEventListener('input', event => {
  filterUsers(event.target.value);
});

fetchUsers();
