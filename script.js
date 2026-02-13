const pages = {
    home: document.getElementById('home-page'),
    login: document.getElementById('login-page'),
    register: document.getElementById('register-page'),
    dashboard: document.getElementById('dashboard-page')
};

const roleLoggedOut = document.querySelector('.role-logged-out');
const roleLoggedIn = document.querySelector('.role-logged-in');
const navbarUsername = document.getElementById('navbar-username');

let users = []; // temporary storage

function showPage(pageName, user=null) {
    Object.values(pages).forEach(p => p.style.display = 'none');
    pages[pageName].style.display = 'block';
    if(pageName === 'dashboard' && user) {
        roleLoggedOut.style.display = 'none';
        roleLoggedIn.style.display = 'block';
        navbarUsername.textContent = user.email;
        document.getElementById('profile-email-input').value = user.email;
        document.getElementById('profile-role-input').value = user.role;
    } else {
        roleLoggedOut.style.display = 'block';
        roleLoggedIn.style.display = 'none';
    }
}

// Navigation buttons
document.getElementById('get-started-btn').onclick = () => showPage('login');
document.getElementById('nav-login-btn').onclick = () => showPage('login');
document.getElementById('nav-register-btn').onclick = () => showPage('register');
document.getElementById('switch-to-register').onclick = () => showPage('register');
document.getElementById('switch-to-login').onclick = () => showPage('login');

// Register
document.getElementById('registerForm').onsubmit = e => {
    e.preventDefault();
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-password-confirm').value;
    if(password !== confirm) return alert("Passwords do not match!");
    users.push({email, password, role: 'Admin'});
    alert('Registered as ' + email);
    showPage('login');
};

// Login
document.getElementById('loginForm').onsubmit = e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const user = users.find(u => u.email === email && u.password === password);
    if(!user) return alert('Invalid email or password');
    alert('Logged in as ' + email);
    showPage('dashboard', user);
};

// Profile update
document.getElementById('profileForm').onsubmit = e => {
    e.preventDefault();
    const newEmail = document.getElementById('profile-email-input').value;
    const user = users.find(u => u.email === navbarUsername.textContent);
    if(user) user.email = newEmail;
    navbarUsername.textContent = newEmail;
    alert('Profile updated temporarily!');
};

// Logout
document.getElementById('logout-link').onclick = () => showPage('home');

    let employees = [];
let editingIndex = null;

function showEmployees() {
    hideAllPages();
    document.getElementById('employees-page').style.display = 'block';
    renderEmployees();
}

function renderEmployees() {
    const tbody = document.getElementById('employee-tbody');
    tbody.innerHTML = '';
    employees.forEach((emp, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.email}</td>
                <td>${emp.position}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="editEmployee(${i})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

document.getElementById('employee-form').onsubmit = e => {
    e.preventDefault();
    const emp = {
        id: document.getElementById('emp-id').value,
        email: document.getElementById('emp-email').value,
        position: document.getElementById('emp-position').value,
        department: document.getElementById('emp-department').value,
        hiredate: document.getElementById('emp-hiredate').value
    };

    if (editingIndex !== null) {
        employees[editingIndex] = emp;
        editingIndex = null;
    } else {
        employees.push(emp);
    }

    renderEmployees();
    document.getElementById('employee-form').reset();
};

document.getElementById('emp-cancel').onclick = () => {
    editingIndex = null;
    document.getElementById('employee-form').reset();
};

function editEmployee(i) {
    const emp = employees[i];
    editingIndex = i;
    document.getElementById('emp-id').value = emp.id;
    document.getElementById('emp-email').value = emp.email;
    document.getElementById('emp-position').value = emp.position;
    document.getElementById('emp-department').value = emp.department;
    document.getElementById('emp-hiredate').value = emp.hiredate;
}

function deleteEmployee(i) {
    if (confirm('Delete this employee?')) {
        employees.splice(i, 1);
        renderEmployees();
    }
}

// Utility to hide other pages
function hideAllPages() {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
}

