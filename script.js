// ================= PAGE REFERENCES =================
const pages = {
    home: document.getElementById('home-page'),
    login: document.getElementById('login-page'),
    register: document.getElementById('register-page'),
    dashboard: document.getElementById('dashboard-page'),
    employees: document.getElementById('employees-page'),
    departments: document.getElementById('departments-page'),
    accounts: document.getElementById('accounts-page'),
    requests: document.getElementById('requests-page')
};

const roleLoggedOut = document.querySelector('.role-logged-out');
const roleLoggedIn = document.querySelector('.role-logged-in');
const navbarUsername = document.getElementById('navbar-username');

let users = [];
let currentUser = null;

// ================= PAGE SWITCHING =================
function showPage(pageName, user = null) {
    // hide all main pages
    Object.values(pages).forEach(p => p.style.display = 'none');
    document.getElementById('employees-page').style.display = 'none';

    // show requested page
    if (pages[pageName]) pages[pageName].style.display = 'block';

    if (pageName === 'dashboard' && user) {
        currentUser = user;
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

// ================= NAVIGATION =================
document.getElementById('get-started-btn').onclick = () => showPage('login');
document.getElementById('nav-login-btn').onclick = () => showPage('login');
document.getElementById('nav-register-btn').onclick = () => showPage('register');
document.getElementById('switch-to-register').onclick = () => showPage('register');
document.getElementById('switch-to-login').onclick = () => showPage('login');

// Dropdown links
document.getElementById('employees-link').onclick = e => {
    e.preventDefault();
    showEmployees();
};

document.getElementById('logout-link').onclick = e => {
    e.preventDefault();
    currentUser = null;
    showPage('home');
};

// Profile link
document.getElementById('profile-link').onclick = e => {
    e.preventDefault();
    showPage('dashboard', currentUser);
};
 // departments links
document.getElementById('departments-link').onclick = e => {
    e.preventDefault();
    showDepartments();
};
// Accounts links
document.getElementById('accounts-link')?.addEventListener('click', e => {
    e.preventDefault();
    showAccounts();
});



// ================= REGISTER =================
document.getElementById('registerForm').onsubmit = e => {
    e.preventDefault();

    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-password-confirm').value;

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    users.push({ email, password, role: 'Admin' });
    alert('Registered successfully!');
    showPage('login');
};

// ================= LOGIN =================
document.getElementById('loginForm').onsubmit = e => {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert('Invalid email or password');
        return;
    }

    alert('Login successful!');
    showPage('dashboard', user);
};

// ================= PROFILE UPDATE =================
document.getElementById('profileForm').onsubmit = e => {
    e.preventDefault();

    const newEmail = document.getElementById('profile-email-input').value;

    if (currentUser) {
        currentUser.email = newEmail;
        navbarUsername.textContent = newEmail;
    }

    alert('Profile updated!');
};

// ================= EMPLOYEES SECTION =================
let employees = [
    {id: '1001', name: 'Alpha', position: 'Developer', department: 'Engineer' },
    {id: '1002', name: 'Bravo', position: 'Software Developer', department: 'Engineer' }
];
let editingIndex = null;

function showEmployees() {
    // hide main pages
    Object.values(pages).forEach(p => p.style.display = 'none');
    document.getElementById('employees-page').style.display = 'block';
    renderEmployees();
    document.getElementById('employee-form').style.display = 'none';
}

function renderEmployees() {
    const tbody = document.getElementById('employee-tbody');
    tbody.innerHTML = '';

    employees.forEach((emp, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.position}</td>
                <td>${emp.department}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="editEmployee(${i})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// Show employee form
document.getElementById('add-employee-btn').onclick = () => {
    editingIndex = null;
    document.getElementById('employee-form').reset();
    document.getElementById('employee-form').style.display = 'block';
};

// Save employee
document.getElementById('employee-form').onsubmit = e => {
    e.preventDefault();

    const emp = {
        id: document.getElementById('emp-id').value,
        name: document.getElementById('emp-name').value,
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
    document.getElementById('employee-form').style.display = 'none';
};

// Cancel employee form
document.getElementById('emp-cancel').onclick = () => {
    editingIndex = null;
    document.getElementById('employee-form').reset();
    document.getElementById('employee-form').style.display = 'none';
};

// Edit employee
function editEmployee(i) {
    const emp = employees[i];
    editingIndex = i;

    document.getElementById('emp-id').value = emp.id;
    document.getElementById('emp-name').value = emp.name;
    document.getElementById('emp-email').value = emp.email;
    document.getElementById('emp-position').value = emp.position;
    document.getElementById('emp-department').value = emp.department;
    document.getElementById('emp-hiredate').value = emp.hiredate;

    document.getElementById('employee-form').style.display = 'block';
}

// Delete employee
function deleteEmployee(i) {
    if (confirm('Delete this employee?')) {
        employees.splice(i, 1);
        renderEmployees();
    }
}


// ================= DEPARTMENTS SECTION =================
let departments = [
    {name: 'Engineering', description: 'software Team'},
    {name: 'HR', description: 'Human Resources'}

];
let editingDeptIndex = null;

function showDepartments() {
    // hide all pages
    Object.values(pages).forEach(p => p.style.display = 'none');
    document.getElementById('employees-page').style.display = 'none';
    document.getElementById('departments-page').style.display = 'block';
    renderDepartments();
    document.getElementById('department-form').style.display = 'none';
}

function renderDepartments() {
    const tbody = document.getElementById('department-tbody');
    tbody.innerHTML = '';

    departments.forEach((dept, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${dept.name}</td>
                <td>${dept.description}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="editDepartment(${i})">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteDepartment(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// Show form when Add Department button clicked
document.getElementById('add-department-btn').onclick = () => {
    editingDeptIndex = null;
    document.getElementById('department-form').reset();
    document.getElementById('department-form').style.display = 'block';
};

// Save department
document.getElementById('department-form').onsubmit = e => {
    e.preventDefault();

    const dept = {
        name: document.getElementById('dept-name').value,
        description: document.getElementById('dept-desc').value
    };

    if (editingDeptIndex !== null) {
        departments[editingDeptIndex] = dept;
        editingDeptIndex = null;
    } else {
        departments.push(dept);
    }

    renderDepartments();
    document.getElementById('department-form').reset();
    document.getElementById('department-form').style.display = 'none';
};

// Cancel department form
document.getElementById('dept-cancel').onclick = () => {
    editingDeptIndex = null;
    document.getElementById('department-form').reset();
    document.getElementById('department-form').style.display = 'none';
};

// Edit department
function editDepartment(i) {
    const dept = departments[i];
    editingDeptIndex = i;

    document.getElementById('dept-name').value = dept.name;
    document.getElementById('dept-desc').value = dept.description;

    document.getElementById('department-form').style.display = 'block';
}

// Delete department
function deleteDepartment(i) {
    if (confirm('Delete this department?')) {
        departments.splice(i, 1);
        renderDepartments();
    }
}

// ================= ACCOUNTS SECTION =================
let accounts = [
    {firstname: 'Jak Coloen', lastname: 'Moeko', email: '123@gmail.com', role: 'Admin', verifiedEmoji: '✅❌'}
];
let editingAccountIndex = null;

function showAccounts() {
    // hide all pages
    Object.values(pages).forEach(p => p.style.display = 'none');
    document.getElementById('accounts-page').style.display = 'block';
    renderAccounts();
    document.getElementById('account-form').style.display = 'none';
}

function renderAccounts() {
    const tbody = document.getElementById('accounts-tbody');
    tbody.innerHTML = '';

  accounts.forEach((acc, i) => {
        const verifiedEmoji = acc.verified === 'Yes' ? '✅' : '❌';

        tbody.innerHTML += `
            <tr>
                <td>${acc.firstname} ${acc.lastname}</td>
                <td>${acc.email}</td>
                <td>${acc.role}</td>
                <td>${verifiedEmoji}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="editAccount(${i})">Edit</button>
                    <button class="btn btn-sm btn-warning" onclick="resetPassword(${i})">Reset Password</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteAccount(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

// Show form when Add Account button clicked
document.getElementById('add-account-btn').onclick = () => {
    editingAccountIndex = null;
    document.getElementById('account-form').reset();
    document.getElementById('account-form').style.display = 'block';
};

// Save account
document.getElementById('account-form').onsubmit = e => {
    e.preventDefault();

    const acc = {
        firstname: document.getElementById('acc-firstname').value,
        lastname: document.getElementById('acc-lastname').value,
        email: document.getElementById('acc-email').value,
        password: document.getElementById('acc-password').value,
        role: document.getElementById('acc-role').value,
        verified: document.getElementById('acc-verified').value
    };

    if (editingAccountIndex !== null) {
        accounts[editingAccountIndex] = acc;
        editingAccountIndex = null;
    } else {
        accounts.push(acc);
    }

    renderAccounts();
    document.getElementById('account-form').reset();
    document.getElementById('account-form').style.display = 'none';
};

// Cancel account form
document.getElementById('acc-cancel').onclick = () => {
    editingAccountIndex = null;
    document.getElementById('account-form').reset();
    document.getElementById('account-form').style.display = 'none';
};

//reset password
function resetPassword(i) {
    const newPass = prompt(`Enter new password for ${accounts[i].firstname} ${accounts[i].lastname}:`);
    if (newPass !== null && newPass.trim() !== '') {
        accounts[i].password = newPass;
        alert(`Password updated for ${accounts[i].firstname} ${accounts[i].lastname}`);
    }
}


// Edit account
function editAccount(i) {
    const acc = accounts[i];
    editingAccountIndex = i;

    document.getElementById('acc-firstname').value = acc.firstname;
    document.getElementById('acc-lastname').value = acc.lastname;
    document.getElementById('acc-email').value = acc.email;
    document.getElementById('acc-password').value = acc.password;
    document.getElementById('acc-role').value = acc.role;
    document.getElementById('acc-verified').value = acc.verified;

    document.getElementById('account-form').style.display = 'block';
}

// Delete account
function deleteAccount(i) {
    if (confirm('Delete this account?')) {
        accounts.splice(i, 1);
        renderAccounts();
    }
}

// ================= REQUESTS SECTION =================
let requests = [];
let requestModal = new bootstrap.Modal(document.getElementById('requestModal'));

document.getElementById('requests-link')?.addEventListener('click', e => {
    e.preventDefault();
    showRequests();
});

function showRequests() {
    Object.values(pages).forEach(p => p.style.display = 'none');
    document.getElementById('requests-page').style.display = 'block';
    renderRequests();
}

document.getElementById('add-request-btn').onclick = () => {
    document.getElementById('items-container').innerHTML = '';
    addItemRow();
    requestModal.show();
};

function addItemRow(name = '', qty = 1) {
    const container = document.getElementById('items-container');

    const row = document.createElement('div');
    row.className = 'd-flex mb-2 gap-2';

    row.innerHTML = `
        <input type="text" class="form-control" placeholder="Item name" value="${name}">
        <input type="number" class="form-control" style="width:80px" value="${qty}">
        <button class="btn btn-danger btn-sm">X</button>
    `;

    row.querySelector('button').onclick = () => row.remove();
    container.appendChild(row);
}

document.getElementById('add-item-btn').onclick = () => {
    addItemRow();
};

document.getElementById('submit-request-btn').onclick = () => {
    const type = document.getElementById('request-type').value;
    const rows = document.querySelectorAll('#items-container .d-flex');

    let items = [];

    rows.forEach(row => {
        const name = row.children[0].value;
        const qty = row.children[1].value;
        if (name.trim() !== '') {
            items.push({ name, qty });
        }
    });

    if (items.length === 0) {
        alert("Add at least one item.");
        return;
    }

    requests.push({ type, items });
    requestModal.hide();
    renderRequests();
};

function renderRequests() {
    const tbody = document.getElementById('requests-tbody');
    const table = document.getElementById('requests-table');
    const emptyText = document.getElementById('no-requests-text');

    tbody.innerHTML = '';

    if (requests.length === 0) {
        table.style.display = 'none';
        emptyText.style.display = 'block';
        return;
    }

    emptyText.style.display = 'none';
    table.style.display = 'table';

    requests.forEach((req, i) => {
        const itemsText = req.items.map(item => `${item.name} (${item.qty})`).join(', ');

        tbody.innerHTML += `
            <tr>
                <td>${req.type}</td>
                <td>${itemsText}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteRequest(${i})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteRequest(i) {
    if (confirm("Delete this request?")) {
        requests.splice(i, 1);
        renderRequests();
    }
}
