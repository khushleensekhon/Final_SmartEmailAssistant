// API Configuration
const API_BASE_URL = 'http://localhost:8081';

// Global state
let currentTab = 'users';
let currentEditId = null;
let currentUserId = null;
let users = [];
let emails = [];
let categories = [];
let followUps = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeAppOffline();
});

function initializeApp() {
    setupEventListeners();
    loadUsers();
    showWelcomeScreen();
}

function initializeAppOffline() {
    setupEventListeners();
    loadUsersFromStorage();
    showWelcomeScreen();
}

function loadUsersFromStorage() {
    // Load users from localStorage first, then add demo users if empty
    const savedUsers = localStorage.getItem('emailAssistantUsers');
    const savedEmails = localStorage.getItem('emailAssistantEmails');
    const savedCategories = localStorage.getItem('emailAssistantCategories');
    const savedTemplates = localStorage.getItem('emailAssistantTemplates');
    const savedFollowUps = localStorage.getItem('emailAssistantFollowUps');
    
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        // Load demo users for first-time offline mode
        users = [
            {id: 1, name: "Alice", email: "alice@example.com"},
            {id: 2, name: "Bob", email: "bob@example.com"},
            {id: 3, name: "Charlie", email: "charlie@example.com"}
        ];
        saveUsersToStorage();
    }
    
    if (savedEmails) {
        emails = JSON.parse(savedEmails);
    } else {
        emails = [];
        loadDemoEmails(); // Load demo emails for first time
    }
    
    if (savedCategories) {
        categories = JSON.parse(savedCategories);
    } else {
        categories = [
            {id: 1, name: "Work", color: "#ff5722", description: "Work related emails"},
            {id: 2, name: "Personal", color: "#2196f3", description: "Personal emails"}
        ];
        saveCategoriesToStorage();
    }
    
    if (savedTemplates) {
        templates = JSON.parse(savedTemplates);
    } else {
        templates = [
            {id: 1, name: "Meeting Request", subject: "Meeting Request", content: "Hi, I would like to schedule a meeting..."},
            {id: 2, name: "Follow Up", subject: "Following up", content: "Just following up on our previous conversation..."}
        ];
        saveTemplatesToStorage();
    }
    
    if (savedFollowUps) {
        followUps = JSON.parse(savedFollowUps);
    } else {
        followUps = [];
    }
    
    populateUserSelector();
    renderUsersTable();
}

// ================ LOCAL STORAGE FUNCTIONS ================

function saveUsersToStorage() {
    localStorage.setItem('emailAssistantUsers', JSON.stringify(users));
}

function saveEmailsToStorage() {
    localStorage.setItem('emailAssistantEmails', JSON.stringify(emails));
}

function saveCategoriesToStorage() {
    localStorage.setItem('emailAssistantCategories', JSON.stringify(categories));
}

function saveTemplatesToStorage() {
    localStorage.setItem('emailAssistantTemplates', JSON.stringify(templates));
}

function saveFollowUpsToStorage() {
    localStorage.setItem('emailAssistantFollowUps', JSON.stringify(followUps));
}

function clearAllStorage() {
    localStorage.removeItem('emailAssistantUsers');
    localStorage.removeItem('emailAssistantEmails');
    localStorage.removeItem('emailAssistantCategories');
    localStorage.removeItem('emailAssistantTemplates');
    localStorage.removeItem('emailAssistantFollowUps');
}

function clearAllData() {
    if (confirm('Are you sure you want to clear all saved data? This will remove all users, emails, follow-ups, and reset to demo data. This action cannot be undone!')) {
        // Clear localStorage
        clearAllStorage();
        
        // Reset current user
        currentUserId = null;
        
        // Reload the app with fresh demo data
        location.reload();
        
        showToast('All data cleared! App reloaded with demo data.', 'success');
    }
}

function loadDemoEmails() {
    // No demo emails - start with empty array
    emails = [
        {
            id: 1, 
            userId: 1,
            subject: "Welcome to Our Platform", 
            senderEmail: "admin@company.com",
            sender: "admin@company.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "Welcome to our amazing platform! We're excited to have you on board. Let's get started with your journey.",
            receivedDate: "2025-10-01T10:00:00Z",
            receivedAt: "2025-10-01T10:00:00Z",
            sentiment: "POSITIVE",
            category: "WORK",
            archived: false,
            isReply: false
        },
        {
            id: 2, 
            userId: 1,
            subject: "Project Update - Q4 Goals", 
            senderEmail: "manager@company.com",
            sender: "manager@company.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "Hi John, Here's the latest update on our Q4 project goals. We need to discuss the timeline and deliverables for next week.",
            receivedDate: "2025-10-02T14:30:00Z",
            receivedAt: "2025-10-02T14:30:00Z",
            sentiment: "NEUTRAL",
            category: "WORK",
            archived: false,
            isReply: false
        },
        {
            id: 3, 
            userId: 1,
            subject: "Marketing Campaign Results", 
            senderEmail: "marketing@company.com",
            sender: "marketing@company.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "Great news! Our latest marketing campaign exceeded expectations with a 25% increase in engagement. The social media response has been fantastic!",
            receivedDate: "2025-09-30T09:15:00Z",
            receivedAt: "2025-09-30T09:15:00Z",
            sentiment: "POSITIVE",
            category: "WORK",
            archived: false,
            isReply: false
        },
        {
            id: 4, 
            userId: 1,
            subject: "Personal Reminder - Doctor Appointment", 
            senderEmail: "calendar@gmail.com",
            sender: "calendar@gmail.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "This is a reminder for your doctor appointment scheduled for tomorrow at 3 PM. Please don't forget to bring your insurance card.",
            receivedDate: "2025-10-01T16:00:00Z",
            receivedAt: "2025-10-01T16:00:00Z",
            sentiment: "NEUTRAL",
            category: "PERSONAL",
            archived: false,
            isReply: false
        },
        {
            id: 5, 
            userId: 1,
            subject: "Support Ticket #12345 - Issue Resolved", 
            senderEmail: "support@company.com",
            sender: "support@company.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "Your support ticket has been resolved. We apologize for any inconvenience caused. The system is now working properly.",
            receivedDate: "2025-09-29T11:45:00Z",
            receivedAt: "2025-09-29T11:45:00Z",
            sentiment: "POSITIVE",
            category: "WORK",
            archived: true,
            isReply: false
        },
        {
            id: 6, 
            userId: 1,
            subject: "Weekly Newsletter - Tech Updates", 
            senderEmail: "newsletter@techblog.com",
            sender: "newsletter@techblog.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "This week's top tech stories: AI advancements, new programming frameworks, and cybersecurity updates. Stay informed!",
            receivedDate: "2025-09-28T08:00:00Z",
            receivedAt: "2025-09-28T08:00:00Z",
            sentiment: "NEUTRAL",
            category: "PERSONAL",
            archived: false,
            isReply: false
        },
        {
            id: 7, 
            userId: 2,
            subject: "Meeting Cancelled - Urgent", 
            senderEmail: "boss@company.com",
            sender: "boss@company.com", 
            recipientEmail: "jane@example.com",
            recipient: "jane@example.com",
            body: "Unfortunately, we need to cancel today's meeting due to an emergency. We'll reschedule for next week. Sorry for the short notice.",
            receivedDate: "2025-10-02T07:30:00Z",
            receivedAt: "2025-10-02T07:30:00Z",
            sentiment: "NEGATIVE",
            category: "WORK",
            archived: false,
            isReply: false
        },
        {
            id: 8, 
            userId: 2,
            subject: "Happy Birthday!", 
            senderEmail: "friend@gmail.com",
            sender: "friend@gmail.com", 
            recipientEmail: "jane@example.com",
            recipient: "jane@example.com",
            body: "Happy Birthday Jane! Hope you have a wonderful day filled with joy and celebration. Can't wait to party with you!",
            receivedDate: "2025-10-01T12:00:00Z",
            receivedAt: "2025-10-01T12:00:00Z",
            sentiment: "POSITIVE",
            category: "PERSONAL",
            archived: false,
            isReply: false
        }
    ];
    // Clear all demo emails - start fresh
    emails = [];
    saveEmailsToStorage();
}

// User Selection Management
function showWelcomeScreen() {
    // Show welcome screen if no users exist, otherwise show user selection
    if (users.length === 0) {
        document.getElementById('userSelection').style.display = 'none';
    document.getElementById('userDashboard').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'flex';
    document.getElementById('userContent').style.display = 'none';
    } else {
        document.getElementById('userSelection').style.display = 'block';
        document.getElementById('userDashboard').style.display = 'none';
        document.getElementById('welcomeScreen').style.display = 'none';
        document.getElementById('userContent').style.display = 'none';
    }
}

function selectUser() {
    const userSelect = document.getElementById('userSelect');
    const userId = userSelect.value;
    
    if (!userId) {
        showToast('Please select a user first', 'error');
        return;
    }
    
    currentUserId = parseInt(userId);
    const selectedUser = users.find(u => u.id === currentUserId);
    
    if (selectedUser) {
        showUserDashboard(selectedUser);
    } else {
        showToast('User not found', 'error');
    }
}

function selectWelcomeUser() {
    const welcomeUserSelect = document.getElementById('welcomeUserSelect');
    const userId = welcomeUserSelect.value;
    
    if (!userId) {
        showToast('Please select a user first', 'error');
        return;
    }
    
    currentUserId = parseInt(userId);
    const selectedUser = users.find(u => u.id === currentUserId);
    
    if (selectedUser) {
        showUserDashboard(selectedUser);
    } else {
        showToast('User not found', 'error');
    }
}

function showUserDashboard(user) {
    document.getElementById('userSelection').style.display = 'none';
    document.getElementById('userDashboard').style.display = 'block';
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('userContent').style.display = 'block';
    
    document.getElementById('selectedUserName').textContent = `Welcome, ${user.name}!`;
    
    // Load user-specific data
    loadUserData();
    
    // Show the users tab by default
    switchTab('users');
}

function changeUser() {
    currentUserId = null;
    showWelcomeScreen();
    document.getElementById('userSelect').value = '';
}

async function loadUserData() {
    if (!currentUserId) return;
    
    // Temporarily disabled API calls - showing demo data
    try {
        // Load all data for the selected user in sequence to ensure dependencies
        // await loadEmails();
        // await loadCategories();
        // await loadTemplates();
        // await loadFollowUps();
        
        // Show demo data instead
        showDemoData();
    } catch (error) {
        console.error('Error loading user data:', error);
        showToast('Welcome! Demo data loaded.', 'info');
    }
}

function showDemoData() {
    // Demo data with comprehensive examples for search testing
    emails = [
        {
            id: 1, 
            userId: 1,
            subject: "Welcome to Our Platform", 
            senderEmail: "admin@company.com",
            sender: "admin@company.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "Welcome to our amazing platform! We're excited to have you on board. Let's get started with your journey.",
            receivedDate: "2025-10-01T10:00:00Z",
            receivedAt: "2025-10-01T10:00:00Z",
            sentiment: "POSITIVE",
            category: "WORK",
            archived: false,
            isReply: false
        },
        {
            id: 2, 
            userId: 1,
            subject: "Project Update - Q4 Goals", 
            senderEmail: "manager@company.com",
            sender: "manager@company.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "Hi John, Here's the latest update on our Q4 project goals. We need to discuss the timeline and deliverables for next week.",
            receivedDate: "2025-10-02T14:30:00Z",
            receivedAt: "2025-10-02T14:30:00Z",
            sentiment: "NEUTRAL",
            category: "WORK",
            archived: false,
            isReply: false
        },
        {
            id: 3, 
            userId: 1,
            subject: "Marketing Campaign Results", 
            senderEmail: "marketing@company.com",
            sender: "marketing@company.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "Great news! Our latest marketing campaign exceeded expectations with a 25% increase in engagement. The social media response has been fantastic!",
            receivedDate: "2025-09-30T09:15:00Z",
            receivedAt: "2025-09-30T09:15:00Z",
            sentiment: "POSITIVE",
            category: "WORK",
            archived: false,
            isReply: false
        },
        {
            id: 4, 
            userId: 1,
            subject: "Personal Reminder - Doctor Appointment", 
            senderEmail: "calendar@gmail.com",
            sender: "calendar@gmail.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "This is a reminder for your doctor appointment scheduled for tomorrow at 3 PM. Please don't forget to bring your insurance card.",
            receivedDate: "2025-10-01T16:00:00Z",
            receivedAt: "2025-10-01T16:00:00Z",
            sentiment: "NEUTRAL",
            category: "PERSONAL",
            archived: false,
            isReply: false
        },
        {
            id: 5, 
            userId: 1,
            subject: "Support Ticket #12345 - Issue Resolved", 
            senderEmail: "support@company.com",
            sender: "support@company.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "Your support ticket has been resolved. We apologize for any inconvenience caused. The system is now working properly.",
            receivedDate: "2025-09-29T11:45:00Z",
            receivedAt: "2025-09-29T11:45:00Z",
            sentiment: "POSITIVE",
            category: "WORK",
            archived: true,
            isReply: false
        },
        {
            id: 6, 
            userId: 1,
            subject: "Weekly Newsletter - Tech Updates", 
            senderEmail: "newsletter@techblog.com",
            sender: "newsletter@techblog.com", 
            recipientEmail: "john@example.com",
            recipient: "john@example.com",
            body: "This week's top tech stories: AI advancements, new programming frameworks, and cybersecurity updates. Stay informed!",
            receivedDate: "2025-09-28T08:00:00Z",
            receivedAt: "2025-09-28T08:00:00Z",
            sentiment: "NEUTRAL",
            category: "PERSONAL",
            archived: false,
            isReply: false
        },
        {
            id: 7, 
            userId: 2,
            subject: "Meeting Cancelled - Urgent", 
            senderEmail: "boss@company.com",
            sender: "boss@company.com", 
            recipientEmail: "jane@example.com",
            recipient: "jane@example.com",
            body: "Unfortunately, we need to cancel today's meeting due to an emergency. We'll reschedule for next week. Sorry for the short notice.",
            receivedDate: "2025-10-02T07:30:00Z",
            receivedAt: "2025-10-02T07:30:00Z",
            sentiment: "NEGATIVE",
            category: "WORK",
            archived: false,
            isReply: false
        },
        {
            id: 8, 
            userId: 2,
            subject: "Happy Birthday!", 
            senderEmail: "friend@gmail.com",
            sender: "friend@gmail.com", 
            recipientEmail: "jane@example.com",
            recipient: "jane@example.com",
            body: "Happy Birthday Jane! Hope you have a wonderful day filled with joy and celebration. Can't wait to party with you!",
            receivedDate: "2025-10-01T12:00:00Z",
            receivedAt: "2025-10-01T12:00:00Z",
            sentiment: "POSITIVE",
            category: "PERSONAL",
            archived: false,
            isReply: false
        }
    ];
    categories = [
        {id: 1, name: "Work", color: "#ff5722", description: "Work related emails"},
        {id: 2, name: "Personal", color: "#2196f3", description: "Personal emails"}
    ];
    templates = [
        {id: 1, name: "Meeting Request", subject: "Meeting Request", content: "Hi, I would like to schedule a meeting..."},
        {id: 2, name: "Follow Up", subject: "Following up", content: "Just following up on our previous conversation..."}
    ];
    followUps = [
        {id: 1, emailId: 1, userId: 1, dueDate: "2025-10-05", note: "Follow up on project status", status: "PENDING"},
        {id: 2, emailId: 2, userId: 1, dueDate: "2025-10-07", note: "Check client feedback", status: "PENDING"},
        {id: 3, emailId: 3, userId: 2, dueDate: "2025-10-08", note: "Schedule meeting", status: "PENDING"}
    ];
    
    // Render demo data
    renderEmailsTable();
    renderCategoriesTable();
    renderTemplatesTable();
    renderFollowUpsTable();
    
    // Initialize search results counter
    if (currentUserId) {
        const userEmails = emails.filter(e => e.userId === currentUserId);
        updateSearchResults(userEmails.length, 'all emails');
    }
}

function setupEventListeners() {
    // Tab navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });

    // Modal close
    document.querySelector('.close').addEventListener('click', closeModal);
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('modal');
        if (event.target === modal) {
            closeModal();
        }
    });
}

// Tab Management
async function switchTab(tabName) {
    if (!currentUserId) {
        showToast('Please select a user first', 'error');
        return;
    }
    
    // Update active tab
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update active content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');

    currentTab = tabName;
    
    // Load data for the active tab (offline mode)
    try {
        switch(tabName) {
            case 'emails':
                renderEmailsTable();
                break;
            case 'categories':
                renderCategoriesTable();
                break;
            case 'templates':
                renderTemplatesTable();
                break;
            case 'followups':
                renderFollowUpsTable();
                break;
        }
    } catch (error) {
        console.error('Error switching tab:', error);
        showToast('Tab loaded with demo data', 'info');
    }
}

// API Helper Functions
async function apiCall(endpoint, method = 'GET', data = null) {
    showLoading(true);
    
    try {
        const config = {
            method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (data) {
            config.body = JSON.stringify(data);
        }

        // Ensure endpoint starts with '/'
        if (!endpoint.startsWith('/')) {
            endpoint = '/' + endpoint;
        }

        console.log(`Making API call: ${method} ${API_BASE_URL}${endpoint}`);
        console.log('Request config:', config);

        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        console.log('API Response data:', result);
        showLoading(false);
        return result;
    } catch (error) {
        showLoading(false);
        console.error('Fetch failed:', error.message);
        
        // Check if it's a network error
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            showToast('Network error: Unable to connect to server. Please check if the API server is running on ' + API_BASE_URL, 'error');
        } else if (error.message.includes('Failed to fetch')) {
            showToast('Connection failed: Please check if the API server is running on ' + API_BASE_URL, 'error');
        } else {
            showToast('Error: ' + error.message, 'error');
        }
        throw error;
    }
}

// Loading and Toast Functions
function showLoading(show) {
    const spinner = document.getElementById('loadingSpinner');
    spinner.style.display = show ? 'block' : 'none';
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Modal Functions
function showModal(content) {
    document.getElementById('modalBody').innerHTML = content;
    document.getElementById('modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
    currentEditId = null;
}

// Phone number validation
function isValidPhoneNumber(phone) {
    // Basic phone number validation - accepts various formats
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$|^[\+]?[(]?[\d\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// User Management
async function loadUsers(showSuccessMessage = false) {
    try {
        users = await apiCall('/users');
        populateUserSelector();
        renderUsersTable();
        if (showSuccessMessage) {
            showToast('Users loaded successfully!', 'success');
        }
    } catch (error) {
        console.error('Error loading users:', error);
        showToast('Error loading users: ' + error.message, 'error');
    }
}

async function refreshUsers() {
    showToast('Refreshing user list...', 'info');
    await loadUsers(true);
}

// Test API connection
async function testApiConnection() {
    try {
        console.log('Testing API connection to:', API_BASE_URL);
        const response = await fetch(`${API_BASE_URL}/users`);
        console.log('API Response status:', response.status);
        console.log('API Response headers:', response.headers);
        
        if (response.ok) {
            const data = await response.json();
            console.log('API Response data:', data);
            showToast('API connection successful!', 'success');
        } else {
            console.error('API Error:', response.status, response.statusText);
            showToast(`API Error: ${response.status} - ${response.statusText}`, 'error');
        }
    } catch (error) {
        console.error('API Connection Error:', error);
        showToast('API Connection Failed: ' + error.message, 'error');
    }
}

function populateUserSelector() {
    const userSelect = document.getElementById('userSelect');
    const welcomeUserSelect = document.getElementById('welcomeUserSelect');
    
    // Populate main user selector
    userSelect.innerHTML = '<option value="">Choose a user to get started...</option>';
    
    // Populate welcome screen user selector
    if (welcomeUserSelect) {
        welcomeUserSelect.innerHTML = '<option value="">Choose a user to get started...</option>';
    }
    
    users.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = user.name;
        userSelect.appendChild(option);
        
        if (welcomeUserSelect) {
            const welcomeOption = document.createElement('option');
            welcomeOption.value = user.id;
            welcomeOption.textContent = user.name;
            welcomeUserSelect.appendChild(welcomeOption);
        }
    });
}

function renderUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone || 'N/A'}</td>
            <td>
                <button class="btn btn-sm btn-secondary" onclick="editUser(${user.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        </tr>
    `).join('');
}

function showUserForm(user = null) {
    const isEdit = user !== null;
    const formContent = `
        <h3>${isEdit ? 'Edit User' : 'Add New User'}</h3>
        <form id="userForm">
            <div class="form-group">
                <label for="userName">Name:</label>
                <input type="text" id="userName" name="name" value="${user ? user.name : ''}" required>
            </div>
            <div class="form-group">
                <label for="userEmail">Email:</label>
                <input type="email" id="userEmail" name="email" value="${user ? user.email : ''}" required>
            </div>
            <div class="form-group">
                <label for="userPhone">Phone Number:</label>
                <input type="tel" id="userPhone" name="phone" value="${user ? (user.phone || '') : ''}" placeholder="e.g., +1-555-123-4567">
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">${isEdit ? 'Update' : 'Create'}</button>
            </div>
        </form>
    `;
    
    showModal(formContent);
    
    document.getElementById('userForm').addEventListener('submit', function(e) {
        e.preventDefault();
        if (isEdit) {
            updateUser(user.id);
        } else {
            createUser();
        }
    });
}

async function createUser() {
    const phone = document.getElementById('userPhone').value.trim();
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    
    // Validation
    if (!name) {
        showToast('Please enter a name', 'error');
        return;
    }
    
    if (!email) {
        showToast('Please enter an email', 'error');
        return;
    }
    
    // Basic phone number validation
    if (phone && !isValidPhoneNumber(phone)) {
        showToast('Please enter a valid phone number (e.g., +1-555-123-4567)', 'error');
        return;
    }
    
    try {
        // Create new user offline (generate new ID)
        const newUserId = Math.max(...users.map(u => u.id)) + 1;
        const newUser = {
            id: newUserId,
            name: name,
            email: email,
            phone: phone || null
        };
        
        // Add to users array
        users.push(newUser);
        
        // Save to localStorage
        saveUsersToStorage();
        
        showToast('User created successfully!', 'success');
        closeModal();
        
        // Update UI
        populateUserSelector();
        renderUsersTable();
        
        // Auto-select the new user
        currentUserId = newUser.id;
        showUserDashboard(newUser);
        
        // Clear form
        document.getElementById('userName').value = '';
        document.getElementById('userEmail').value = '';
        document.getElementById('userPhone').value = '';
        
    } catch (error) {
        console.error('Error creating user:', error);
        showToast('Error creating user', 'error');
    }
}

async function updateUser(userId) {
    const phone = document.getElementById('userPhone').value.trim();
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    
    // Validation
    if (!name) {
        showToast('Please enter a name', 'error');
        return;
    }
    
    if (!email) {
        showToast('Please enter an email', 'error');
        return;
    }
    
    // Basic phone number validation
    if (phone && !isValidPhoneNumber(phone)) {
        showToast('Please enter a valid phone number (e.g., +1-555-123-4567)', 'error');
        return;
    }
    
    try {
        // Update user offline
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            users[userIndex] = {
                ...users[userIndex],
                name: name,
                email: email,
                phone: phone || null
            };
            
            showToast('User updated successfully!', 'success');
            closeModal();
            
            // Update UI
            populateUserSelector();
            renderUsersTable();
            
            // Update the user selector if we're on the user selection screen
            if (document.getElementById('userSelection').style.display !== 'none') {
                showWelcomeScreen();
            }
        } else {
            showToast('User not found', 'error');
        }
    } catch (error) {
        console.error('Error updating user:', error);
        showToast('Error updating user', 'error');
    }
}

function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        showUserForm(user);
    }
}

async function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        try {
            // Ensure userId is a number
            const numericUserId = parseInt(userId);
            if (isNaN(numericUserId)) {
                throw new Error('Invalid user ID');
            }
            
            // Delete user offline
            const userIndex = users.findIndex(u => u.id === numericUserId);
            if (userIndex !== -1) {
                users.splice(userIndex, 1);
                
                // Save to localStorage
                saveUsersToStorage();
                
                showToast('User deleted successfully!', 'success');
                
                // Update UI
                populateUserSelector();
                renderUsersTable();
                
                // If we deleted the current user, go back to user selection
                if (currentUserId === numericUserId) {
                    currentUserId = null;
                    showWelcomeScreen();
                } else if (document.getElementById('userSelection').style.display !== 'none') {
                    showWelcomeScreen();
                }
            } else {
                showToast('User not found', 'error');
            }
            
        } catch (error) {
            console.error('Error deleting user:', error);
            showToast('Error deleting user', 'error');
        }
    }
}

// Email Management
async function loadEmails() {
    if (!currentUserId) return;
    
    try {
        emails = await apiCall(`/emails/user/${currentUserId}`);
        renderEmailsTable();
    } catch (error) {
        console.error('Error loading emails:', error);
    }
}

function renderEmailsTable(emailsToRender = null) {
    const tbody = document.getElementById('emailsTableBody');
    if (!tbody) return;
    
    // Use provided emails or filter for current user
    const emailsToShow = emailsToRender || emails.filter(e => e.userId === currentUserId);
    
    tbody.innerHTML = emailsToShow.map(email => `
        <tr class="${email.archived ? 'archived-row' : ''}">
            <td>${email.id}</td>
            <td>${email.senderEmail || email.sender}</td>
            <td>${email.recipientEmail || email.recipient}</td>
            <td class="subject-cell">
                ${email.isReply ? '<i class="fas fa-reply text-info" title="Reply"></i> ' : ''}
                ${email.subject}
            </td>
            <td><span class="category-badge category-${(email.category || 'uncategorized').toLowerCase()}">${email.category || 'Uncategorized'}</span></td>
            <td><span class="sentiment-badge sentiment-${(email.sentiment || 'neutral').toLowerCase()}">${email.sentiment || 'Neutral'}</span></td>
            <td>${new Date(email.receivedDate || email.receivedAt).toLocaleDateString()}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-secondary" onclick="viewEmail(${email.id})" title="View Email">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-info" onclick="generateReply(${email.id})" title="Generate Reply">
                        <i class="fas fa-reply"></i>
                    </button>
                    <button class="btn btn-sm ${email.archived ? 'btn-success' : 'btn-warning'}" 
                            onclick="toggleArchiveEmail(${email.id})" 
                            title="${email.archived ? 'Unarchive' : 'Archive'}">
                        <i class="fas fa-${email.archived ? 'inbox' : 'archive'}"></i>
                    </button>
                    <button class="btn btn-sm btn-primary" onclick="editEmail(${email.id})" title="Edit Email">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteEmail(${email.id})" title="Delete Email">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function showEmailForm(email = null) {
    const isEdit = email !== null;
    // Only allow "Work" and "Personal" in the category dropdown for the Add/Edit Email form
    const allowedCategoryNames = new Set(['Work', 'Personal']);
    const emailFormCategories = categories.filter(cat => allowedCategoryNames.has(cat.name));
    const formContent = `
        <h3>${isEdit ? 'Edit Email' : 'Add New Email'}</h3>
        <form id="emailForm">
            <div class="form-group">
                <label for="emailUserId">User:</label>
                <select id="emailUserId" name="userId" required>
                    <option value="">Select User</option>
                    ${users.map(user => `<option value="${user.id}" ${email && email.userId === user.id ? 'selected' : (currentUserId === user.id ? 'selected' : '')}>${user.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label for="emailSender">Sender:</label>
                <input type="email" id="emailSender" name="sender" value="${email ? email.sender : ''}" required>
            </div>
            <div class="form-group">
                <label for="emailRecipient">Recipient:</label>
                <input type="email" id="emailRecipient" name="recipient" value="${email ? email.recipient : ''}" required>
            </div>
            <div class="form-group">
                <label for="emailSubject">Subject:</label>
                <input type="text" id="emailSubject" name="subject" value="${email ? email.subject : ''}" required>
            </div>
            <div class="form-group">
                <label for="emailBody">Body:</label>
                <textarea id="emailBody" name="body" required>${email ? email.body : ''}</textarea>
            </div>
            <div class="form-group">
                <label for="emailCategory">Category:</label>
                <select id="emailCategory" name="categoryId">
                    <option value="">Select Category</option>
                    <option value="WORK" ${email && email.category === 'WORK' ? 'selected' : ''}>Work</option>
                    <option value="PERSONAL" ${email && email.category === 'PERSONAL' ? 'selected' : ''}>Personal</option>
                </select>
            </div>
            <div class="form-group">
                <label for="emailSentiment">Sentiment:</label>
                <select id="emailSentiment" name="sentiment" required>
                    <option value="POSITIVE" ${email && email.sentiment === 'POSITIVE' ? 'selected' : ''}>Positive</option>
                    <option value="NEGATIVE" ${email && email.sentiment === 'NEGATIVE' ? 'selected' : ''}>Negative</option>
                    <option value="NEUTRAL" ${email && email.sentiment === 'NEUTRAL' ? 'selected' : ''}>Neutral</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">${isEdit ? 'Update' : 'Create'}</button>
            </div>
        </form>
    `;
    
    showModal(formContent);
    
    document.getElementById('emailForm').addEventListener('submit', function(e) {
        e.preventDefault();
        if (isEdit) {
            updateEmail(email.id);
        } else {
            createEmail();
        }
    });
}

async function createEmail() {
    console.log('createEmail called');
    
    const sender = document.getElementById('emailSender').value.trim();
    const recipient = document.getElementById('emailRecipient').value.trim();
    const subject = document.getElementById('emailSubject').value.trim();
    const body = document.getElementById('emailBody').value.trim();
    const sentiment = document.getElementById('emailSentiment').value;
    const categoryValue = document.getElementById('emailCategory').value;
    
    console.log('Form values:', { sender, recipient, subject, body, sentiment, categoryValue, currentUserId });
    
    // Validation
    if (!sender) {
        showToast('Please enter sender email', 'error');
        return;
    }
    
    if (!recipient) {
        showToast('Please enter recipient email', 'error');
        return;
    }
    
    if (!subject) {
        showToast('Please enter email subject', 'error');
        return;
    }
    
    if (!body) {
        showToast('Please enter email body', 'error');
        return;
    }
    
    if (!currentUserId) {
        showToast('User not selected', 'error');
        return;
    }
    
    try {
        console.log('Creating email...');
        
        // Get current user's email
        const currentUser = users.find(u => u.id === currentUserId);
        if (!currentUser) {
            showToast('Current user not found', 'error');
            return;
        }
        
        // Create new email offline
        const newEmailId = emails.length > 0 ? Math.max(...emails.map(e => e.id)) + 1 : 1;
        
        const newEmail = {
            id: newEmailId,
            userId: currentUserId,
            userEmail: currentUser.email, // Add this field for follow-up filtering
            senderEmail: sender,
            sender: sender,
            recipientEmail: recipient,
            recipient: recipient,
            to: recipient, // Add this field too for consistency
            subject: subject,
            body: body,
            sentiment: sentiment,
            category: categoryValue || null,
            receivedDate: new Date().toISOString(),
            receivedAt: new Date().toISOString(),
            archived: false,
            isReply: false
        };
        
        console.log('New email object:', newEmail);
        
        // Add to emails array
        emails.push(newEmail);
        console.log('Email added to array. Total emails:', emails.length);
        
        // Save to localStorage
        saveEmailsToStorage();
        
        showToast('Email created successfully!', 'success');
        closeModal();
        renderEmailsTable();
        
        // Clear form
        document.getElementById('emailSender').value = '';
        document.getElementById('emailRecipient').value = '';
        document.getElementById('emailSubject').value = '';
        document.getElementById('emailBody').value = '';
        document.getElementById('emailSentiment').value = 'NEUTRAL';
        document.getElementById('emailCategory').value = '';
        
    } catch (error) {
        console.error('Error creating email:', error);
        showToast('Error: ' + error.message, 'error');
    }
}

async function updateEmail(emailId) {
    const sender = document.getElementById('emailSender').value.trim();
    const recipient = document.getElementById('emailRecipient').value.trim();
    const subject = document.getElementById('emailSubject').value.trim();
    const body = document.getElementById('emailBody').value.trim();
    const sentiment = document.getElementById('emailSentiment').value;
    const categoryId = document.getElementById('emailCategory').value ? parseInt(document.getElementById('emailCategory').value) : null;
    
    // Validation
    if (!sender) {
        showToast('Please enter sender email', 'error');
        return;
    }
    
    if (!recipient) {
        showToast('Please enter recipient email', 'error');
        return;
    }
    
    if (!subject) {
        showToast('Please enter email subject', 'error');
        return;
    }
    
    if (!body) {
        showToast('Please enter email body', 'error');
        return;
    }
    
    try {
        // Update email offline
        const emailIndex = emails.findIndex(e => e.id === emailId);
        if (emailIndex !== -1) {
            const category = categories.find(c => c.id === categoryId);
            
            emails[emailIndex] = {
                ...emails[emailIndex],
                sender: sender,
                recipient: recipient,
                subject: subject,
                body: body,
                sentiment: sentiment,
                category: category || null,
                categoryId: categoryId
            };
            
            showToast('Email updated successfully!', 'success');
            closeModal();
            renderEmailsTable();
        } else {
            showToast('Email not found', 'error');
        }
    } catch (error) {
        console.error('Error updating email:', error);
        showToast('Error updating email', 'error');
    }
}

function editEmail(emailId) {
    const email = emails.find(e => e.id === emailId);
    if (email) {
        showEmailForm(email);
    }
}

async function deleteEmail(emailId) {
    if (confirm('Are you sure you want to delete this email?')) {
        try {
            // Delete email offline
            const emailIndex = emails.findIndex(e => e.id === emailId);
            if (emailIndex !== -1) {
                emails.splice(emailIndex, 1);
                
                // Save to localStorage
                saveEmailsToStorage();
                
                showToast('Email deleted successfully!', 'success');
                renderEmailsTable();
            } else {
                showToast('Email not found', 'error');
            }
        } catch (error) {
            console.error('Error deleting email:', error);
            showToast('Error deleting email', 'error');
        }
    }
}

async function archiveEmail(emailId) {
    try {
        // Archive email offline
        const emailIndex = emails.findIndex(e => e.id === emailId);
        if (emailIndex !== -1) {
            emails[emailIndex].archived = true;
            
            // Save to localStorage
            saveEmailsToStorage();
            
            showToast('Email archived successfully!', 'success');
            renderEmailsTable();
        } else {
            showToast('Email not found', 'error');
        }
    } catch (error) {
        console.error('Error archiving email:', error);
        showToast('Error archiving email', 'error');
    }
}

async function unarchiveEmail(emailId) {
    try {
        // Unarchive email offline
        const emailIndex = emails.findIndex(e => e.id === emailId);
        if (emailIndex !== -1) {
            emails[emailIndex].archived = false;
            
            // Save to localStorage
            saveEmailsToStorage();
            
            showToast('Email unarchived successfully!', 'success');
            renderEmailsTable();
        } else {
            showToast('Email not found', 'error');
        }
    } catch (error) {
        console.error('Error unarchiving email:', error);
        showToast('Error unarchiving email', 'error');
    }
}

function searchEmails() {
    const searchInput = document.getElementById("emailSearch").value.trim();
    const categoryFilter = document.getElementById("categoryFilter").value;
    const sentimentFilter = document.getElementById("sentimentFilter").value;

    // Example API call or filtering logic
    fetch(`/api/emails?search=${searchInput}&category=${categoryFilter}&sentiment=${sentimentFilter}`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to fetch emails");
            }
            return response.json();
        })
        .then((emails) => {
            const tableBody = document.getElementById("emailsTableBody");
            tableBody.innerHTML = ""; // Clear existing rows

            // Populate table with search results
            emails.forEach((email) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${email.id}</td>
                    <td>${email.sender}</td>
                    <td>${email.recipient}</td>
                    <td>${email.subject}</td>
                    <td>${email.category}</td>
                    <td>${email.sentiment}</td>
                    <td>${email.received}</td>
                    <td>
                        <button class="btn btn-primary" onclick="viewEmail(${email.id})">View</button>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        })
        .catch((error) => {
            console.error("Error fetching emails:", error);
        });
}

function searchEmailsBySubject() {
    const subject = document.getElementById("emailSearch").value.trim();
    console.log("Searching emails by subject:", subject);

    // Add your API call or filtering logic here
}

function searchEmailsByKeywords() {
    const keywords = document.getElementById("emailSearch").value.trim();
    console.log("Searching emails by keywords:", keywords);

    // Add your API call or filtering logic here
}

// New function for advanced email search by subject keywords
async function searchEmailsBySubject() {
    const searchTerm = document.getElementById('emailSearch').value.trim();
    
    if (!searchTerm) {
        showToast('Please enter search keywords', 'error');
        return;
    }
    
    try {
        showToast('Searching emails by subject keywords...', 'info');
        emails = await apiCall(`/emails/search/subject?keywords=${encodeURIComponent(searchTerm)}`);
        renderEmailsTable();
        showToast(`Found ${emails.length} emails with subject containing "${searchTerm}"`, 'success');
    } catch (error) {
        console.error('Error searching emails by subject:', error);
        showToast('Error searching emails: ' + error.message, 'error');
    }
}

// Function to search emails by multiple keywords
async function searchEmailsByKeywords() {
    const searchTerm = document.getElementById('emailSearch').value.trim();
    
    if (!searchTerm) {
        showToast('Please enter search keywords', 'error');
        return;
    }
    
    // Split search term into individual keywords
    const keywords = searchTerm.split(',').map(k => k.trim()).filter(k => k.length > 0);
    
    if (keywords.length === 0) {
        showToast('Please enter valid keywords', 'error');
        return;
    }
    
    try {
        showToast(`Searching emails with keywords: ${keywords.join(', ')}`, 'info');
        emails = await apiCall(`/emails/search/keywords?keywords=${encodeURIComponent(keywords.join(','))}`);
        renderEmailsTable();
        showToast(`Found ${emails.length} emails matching keywords`, 'success');
    } catch (error) {
        console.error('Error searching emails by keywords:', error);
        showToast('Error searching emails: ' + error.message, 'error');
    }
}

async function exportEmails() {
    const userId = prompt('Enter User ID to export emails:');
    if (!userId) return;
    
    const format = confirm('Export as CSV? (Click OK for CSV, Cancel for JSON)') ? 'csv' : 'json';
    
    try {
        const data = await apiCall(`/emails/export?userId=${userId}&format=${format}`);
        
        // Create and download file
        const blob = new Blob([format === 'csv' ? data : JSON.stringify(data, null, 2)], {
            type: format === 'csv' ? 'text/csv' : 'application/json'
        });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `emails_export_${userId}.${format}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showToast('Export completed!', 'success');
    } catch (error) {
        console.error('Error exporting emails:', error);
    }
}

// Category Management
async function loadCategories() {
    try {
        categories = await apiCall('/categories');
        renderCategoriesTable();
        updateCategoryFilters();
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

function renderCategoriesTable() {
    const tbody = document.getElementById('categoriesTableBody');
    tbody.innerHTML = categories.map(category => `
        <tr>
            <td>${category.id}</td>
            <td>${category.name}</td>
            <td>${category.description || 'N/A'}</td>
            <td>
                <button class="btn btn-sm btn-secondary" onclick="editCategory(${category.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteCategory(${category.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        </tr>
    `).join('');
}

function updateCategoryFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.innerHTML = '<option value="">All Categories</option>' +
            categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('');
    }
}

function showCategoryForm(category = null) {
    const isEdit = category !== null;
    const formContent = `
        <h3>${isEdit ? 'Edit Category' : 'Add New Category'}</h3>
        <form id="categoryForm">
            <div class="form-group">
                <label for="categoryName">Name:</label>
                <input type="text" id="categoryName" name="name" value="${category ? category.name : ''}" required>
            </div>
            <div class="form-group">
                <label for="categoryDescription">Description:</label>
                <textarea id="categoryDescription" name="description">${category ? category.description || '' : ''}</textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">${isEdit ? 'Update' : 'Create'}</button>
            </div>
        </form>
    `;
    
    showModal(formContent);
    
    document.getElementById('categoryForm').addEventListener('submit', function(e) {
        e.preventDefault();
        if (isEdit) {
            updateCategory(category.id);
        } else {
            createCategory();
        }
    });
}

async function createCategory() {
    const formData = {
        name: document.getElementById('categoryName').value,
        description: document.getElementById('categoryDescription').value
    };
    
    try {
        await apiCall('/categories', 'POST', formData);
        showToast('Category created successfully!', 'success');
        closeModal();
        loadCategories();
    } catch (error) {
        console.error('Error creating category:', error);
    }
}

async function updateCategory(categoryId) {
    const formData = {
        name: document.getElementById('categoryName').value,
        description: document.getElementById('categoryDescription').value
    };
    
    try {
        await apiCall(`/categories/${categoryId}`, 'PUT', formData);
        showToast('Category updated successfully!', 'success');
        closeModal();
        loadCategories();
    } catch (error) {
        console.error('Error updating category:', error);
    }
}

function editCategory(categoryId) {
    const category = categories.find(c => c.id === categoryId);
    if (category) {
        showCategoryForm(category);
    }
}

async function deleteCategory(categoryId) {
    if (confirm('Are you sure you want to delete this category?')) {
        try {
            await apiCall(`/categories/${categoryId}`, 'DELETE');
            showToast('Category deleted successfully!', 'success');
            loadCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
        }
    }
}

// Template Management
async function loadTemplates() {
    if (!currentUserId) return;
    
    try {
        templates = await apiCall(`/templates/user/${currentUserId}`);
        renderTemplatesTable();
    } catch (error) {
        console.error('Error loading templates:', error);
    }
}

function renderTemplatesTable() {
    const tbody = document.getElementById('templatesTableBody');
    tbody.innerHTML = templates.map(template => `
        <tr>
            <td>${template.id}</td>
            <td>${template.title}</td>
            <td>${template.body.substring(0, 50)}${template.body.length > 50 ? '...' : ''}</td>
            <td>${template.user ? template.user.name : 'N/A'}</td>
            <td>
                <button class="btn btn-sm btn-secondary" onclick="editTemplate(${template.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-info" onclick="processTemplate(${template.id})">
                    <i class="fas fa-magic"></i> Process
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteTemplate(${template.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        </tr>
    `).join('');
}

function showTemplateForm(template = null) {
    const isEdit = template !== null;
    const formContent = `
        <h3>${isEdit ? 'Edit Template' : 'Add New Template'}</h3>
        <form id="templateForm">
            <div class="form-group">
                <label for="templateUserId">User:</label>
                <select id="templateUserId" name="userId" required>
                    <option value="">Select User</option>
                    ${users.map(user => `<option value="${user.id}" ${template && template.userId === user.id ? 'selected' : ''}>${user.name}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label for="templateTitle">Title:</label>
                <input type="text" id="templateTitle" name="title" value="${template ? template.title : ''}" required>
            </div>
            <div class="form-group">
                <label for="templateBody">Body:</label>
                <textarea id="templateBody" name="body" required placeholder="Use {name}, {date}, {time}, {sender_name} as placeholders">${template ? template.body : ''}</textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">${isEdit ? 'Update' : 'Create'}</button>
            </div>
        </form>
    `;
    
    showModal(formContent);
    
    document.getElementById('templateForm').addEventListener('submit', function(e) {
        e.preventDefault();
        if (isEdit) {
            updateTemplate(template.id);
        } else {
            createTemplate();
        }
    });
}

async function createTemplate() {
    const formData = {
        userId: currentUserId,
        title: document.getElementById('templateTitle').value,
        body: document.getElementById('templateBody').value
    };
    
    try {
        await apiCall('/templates', 'POST', formData);
        showToast('Template created successfully!', 'success');
        closeModal();
        loadTemplates();
    } catch (error) {
        console.error('Error creating template:', error);
    }
}

async function updateTemplate(templateId) {
    const formData = {
        userId: parseInt(document.getElementById('templateUserId').value),
        title: document.getElementById('templateTitle').value,
        body: document.getElementById('templateBody').value
    };
    
    try {
        await apiCall(`/templates/${templateId}`, 'PUT', formData);
        showToast('Template updated successfully!', 'success');
        closeModal();
        loadTemplates();
    } catch (error) {
        console.error('Error updating template:', error);
    }
}

function editTemplate(templateId) {
    const template = templates.find(t => t.id === templateId);
    if (template) {
        showTemplateForm(template);
    }
}

async function deleteTemplate(templateId) {
    if (confirm('Are you sure you want to delete this template?')) {
        try {
            await apiCall(`/templates/${templateId}`, 'DELETE');
            showToast('Template deleted successfully!', 'success');
            loadTemplates();
        } catch (error) {
            console.error('Error deleting template:', error);
        }
    }
}

function processTemplate(templateId) {
    const template = templates.find(t => t.id === templateId);
    if (!template) return;
    
    const formContent = `
        <h3>Process Template: ${template.title}</h3>
        <p><strong>Template Body:</strong></p>
        <div style="background: #f7fafc; padding: 15px; border-radius: 8px; margin-bottom: 20px; font-family: monospace;">
            ${template.body}
        </div>
        <form id="processForm">
            <div class="form-group">
                <label for="processName">Name:</label>
                <input type="text" id="processName" name="name" placeholder="Enter name value">
            </div>
            <div class="form-group">
                <label for="processDate">Date:</label>
                <input type="text" id="processDate" name="date" placeholder="Enter date value">
            </div>
            <div class="form-group">
                <label for="processTime">Time:</label>
                <input type="text" id="processTime" name="time" placeholder="Enter time value">
            </div>
            <div class="form-group">
                <label for="processSenderName">Sender Name:</label>
                <input type="text" id="processSenderName" name="sender_name" placeholder="Enter sender name">
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Process Template</button>
            </div>
        </form>
        <div id="processedResult" style="margin-top: 20px; display: none;">
            <h4>Processed Result:</h4>
            <div id="processedContent" style="background: #f0fff4; padding: 15px; border-radius: 8px; border-left: 4px solid #38a169;"></div>
        </div>
    `;
    
    showModal(formContent);
    
    document.getElementById('processForm').addEventListener('submit', function(e) {
        e.preventDefault();
        processTemplateData(templateId);
    });
}

async function processTemplateData(templateId) {
    const formData = {
        name: document.getElementById('processName').value,
        date: document.getElementById('processDate').value,
        time: document.getElementById('processTime').value,
        sender_name: document.getElementById('processSenderName').value
    };
    
    try {
        const result = await apiCall(`/templates/${templateId}/process`, 'POST', formData);
        document.getElementById('processedContent').textContent = result;
        document.getElementById('processedResult').style.display = 'block';
        showToast('Template processed successfully!', 'success');
    } catch (error) {
        console.error('Error processing template:', error);
    }
}

// Follow-up Management
async function loadFollowUps() {
    if (!currentUserId) return;
    
    try {
        // Filter follow-ups for current user's emails (offline mode)
        const userEmailIds = new Set(emails.filter(e => e.userId === currentUserId).map(e => e.id));
        
        // Since we're working offline, we just render the table with existing followUps data
        renderFollowUpsTable();
    } catch (error) {
        console.error('Error loading follow-ups:', error);
    }
}

function renderFollowUpsTable(followUpsToRender = null) {
    console.log('renderFollowUpsTable called');
    console.log('Current user ID:', currentUserId);
    console.log('Total followUps:', followUps.length);
    
    const tbody = document.getElementById('followupsTableBody');
    if (!tbody) {
        console.error('followupsTableBody not found');
        return;
    }
    
    // Use provided followUps or default to all followUps for current user
    const dataToRender = followUpsToRender || followUps.filter(f => f.userId === currentUserId);
    console.log('Data to render:', dataToRender.length, 'follow-ups');
    
    // Build a lookup map for email subjects
    const emailById = new Map(emails.map(e => [e.id, e]));
    tbody.innerHTML = dataToRender.map(followUp => `
        <tr>
            <td>${followUp.id}</td>
            <td>${(emailById.get(followUp.emailId) && emailById.get(followUp.emailId).subject) ? emailById.get(followUp.emailId).subject : 'N/A'}</td>
            <td>${new Date(followUp.dueDate).toLocaleDateString()}</td>
            <td><span class="status-badge status-${followUp.status.toLowerCase()}">${followUp.status}</span></td>
            <td>
                <button class="btn btn-sm btn-secondary" onclick="editFollowUp(${followUp.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-info" onclick="updateFollowUpStatus(${followUp.id})">
                    <i class="fas fa-check"></i> Update Status
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteFollowUp(${followUp.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        </tr>
    `).join('');
}

function showFollowUpForm(followUp = null) {
    console.log('showFollowUpForm called', { followUp, currentUserId });
    
    // Check if current user is selected
    if (!currentUserId) {
        showToast('Please select a user first', 'error');
        return;
    }
    
    const isEdit = followUp !== null;
    
    // Get current user's email
    const currentUser = users.find(u => u.id === currentUserId);
    if (!currentUser) {
        showToast('User not found', 'error');
        return;
    }
    
    // Get only current user's emails
    const userEmails = emails.filter(email => 
        email.userEmail === currentUser.email && // Only current user's emails
        email.subject && // Must have subject
        email.subject.trim() !== '' // Subject should not be empty
    );
    console.log('User emails found:', userEmails.length, 'for user:', currentUser.email);
    
    // Always show the form, even if no emails
    const formContent = `
        <h3>${isEdit ? 'Edit Follow-up' : 'Add New Follow-up'}</h3>
        <form id="followUpForm">
            <div class="form-group">
                <label for="followUpEmailId">Email:</label>
                <select id="followUpEmailId" name="emailId" required>
                    <option value="">Select Email</option>
                    ${userEmails.map(email => {
                        const category = email.category === 'WORK' ? 'Work' : 'Personal';
                        const displayText = `${email.subject} - ${category}`;
                        return `<option value="${email.id}" ${followUp && followUp.emailId === email.id ? 'selected' : ''}>${displayText}</option>`;
                    }).join('')}
                </select>
                ${userEmails.length === 0 ? '<p class="text-warning"><small>No emails found. Please add some emails first.</small></p>' : ''}
            </div>
            <div class="form-group">
                <label for="followUpDueDate">Due Date:</label>
                <input type="datetime-local" id="followUpDueDate" name="dueDate" value="${followUp ? new Date(followUp.dueDate).toISOString().slice(0, 16) : new Date(Date.now() + 24*60*60*1000).toISOString().slice(0, 16)}" required>
            </div>
            <div class="form-group">
                <label for="followUpStatus">Status:</label>
                <select id="followUpStatus" name="status" required>
                    <option value="PENDING" ${followUp && followUp.status === 'PENDING' ? 'selected' : ''}>Pending</option>
                    <option value="DONE" ${followUp && followUp.status === 'DONE' ? 'selected' : ''}>Done</option>
                    <option value="SNOOZED" ${followUp && followUp.status === 'SNOOZED' ? 'selected' : ''}>Snoozed</option>
                    <option value="OVERDUE" ${followUp && followUp.status === 'OVERDUE' ? 'selected' : ''}>Overdue</option>
                </select>
            </div>
            <div class="form-group">
                <label for="followUpNote">Note (Optional):</label>
                <textarea id="followUpNote" name="note" rows="3" placeholder="Add any notes...">${followUp ? followUp.note || '' : ''}</textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">${isEdit ? 'Update' : 'Create'}</button>
            </div>
        </form>
    `;
    
    console.log('Showing modal with form content');
    showModal(formContent);
    
    console.log('Adding form submit listener');
    document.getElementById('followUpForm').addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Form submitted', { isEdit });
        if (isEdit) {
            updateFollowUp(followUp.id);
        } else {
            createFollowUp();
        }
    });
}

async function createFollowUp() {
    console.log('createFollowUp called');
    
    const emailId = parseInt(document.getElementById('followUpEmailId').value);
    const dueDate = document.getElementById('followUpDueDate').value;
    const status = document.getElementById('followUpStatus').value;
    const note = document.getElementById('followUpNote') ? document.getElementById('followUpNote').value.trim() : '';
    
    console.log('Form values:', { emailId, dueDate, status, note, currentUserId });
    
    // Validation
    if (!emailId || isNaN(emailId)) {
        console.log('Email validation failed:', emailId);
        showToast('Please select an email', 'error');
        return;
    }
    
    if (!dueDate) {
        console.log('Due date validation failed:', dueDate);
        showToast('Please select a due date', 'error');
        return;
    }
    
    if (!currentUserId) {
        console.log('Current user validation failed:', currentUserId);
        showToast('User not selected', 'error');
        return;
    }
    
    try {
        console.log('Creating follow-up...');
        // Create follow-up offline
        const newFollowUpId = followUps.length > 0 ? Math.max(...followUps.map(f => f.id)) + 1 : 1;
        
        const newFollowUp = {
            id: newFollowUpId,
            emailId: emailId,
            userId: currentUserId,
            dueDate: dueDate,
            status: status || 'PENDING',
            note: note || ''
        };
        
        console.log('New follow-up object:', newFollowUp);
        
        // Add to followUps array
        followUps.push(newFollowUp);
        console.log('Follow-up added to array. Total followUps:', followUps.length);
        
        // Save to localStorage
        saveFollowUpsToStorage();
        
        showToast('Follow-up created successfully!', 'success');
        closeModal();
        renderFollowUpsTable();
        
    } catch (error) {
        console.error('Error creating follow-up:', error);
        showToast('Error: ' + error.message, 'error');
    }
}

async function updateFollowUp(followUpId) {
    const emailId = parseInt(document.getElementById('followUpEmailId').value);
    const dueDate = document.getElementById('followUpDueDate').value;
    const status = document.getElementById('followUpStatus').value;
    const note = document.getElementById('followUpNote').value.trim();
    
    // Validation
    if (!emailId) {
        showToast('Please select an email', 'error');
        return;
    }
    
    if (!dueDate) {
        showToast('Please select a due date', 'error');
        return;
    }
    
    try {
        // Update follow-up offline
        const followUpIndex = followUps.findIndex(f => f.id === followUpId);
        if (followUpIndex !== -1) {
            followUps[followUpIndex] = {
                ...followUps[followUpIndex],
                emailId: emailId,
                dueDate: dueDate,
                status: status || 'Pending',
                note: note || ''
            };
            
            // Save to localStorage
            saveFollowUpsToStorage();
            
            showToast('Follow-up updated successfully!', 'success');
            closeModal();
            renderFollowUpsTable();
        } else {
            showToast('Follow-up not found', 'error');
        }
    } catch (error) {
        console.error('Error updating follow-up:', error);
        showToast('Error updating follow-up', 'error');
    }
}

function editFollowUp(followUpId) {
    const followUp = followUps.find(f => f.id === followUpId);
    if (followUp) {
        showFollowUpForm(followUp);
    }
}

async function deleteFollowUp(followUpId) {
    if (confirm('Are you sure you want to delete this follow-up?')) {
        try {
            // Delete follow-up offline
            const followUpIndex = followUps.findIndex(f => f.id === followUpId);
            if (followUpIndex !== -1) {
                followUps.splice(followUpIndex, 1);
                
                // Save to localStorage
                saveFollowUpsToStorage();
                
                showToast('Follow-up deleted successfully!', 'success');
                renderFollowUpsTable();
            } else {
                showToast('Follow-up not found', 'error');
            }
        } catch (error) {
            console.error('Error deleting follow-up:', error);
            showToast('Error deleting follow-up', 'error');
        }
    }
}

function updateFollowUpStatus(followUpId) {
    const followUp = followUps.find(f => f.id === followUpId);
    if (!followUp) return;
    
    const formContent = `
        <h3>Update Follow-up Status</h3>
        <p><strong>Email:</strong> ${followUp.email ? followUp.email.subject : 'N/A'}</p>
        <p><strong>Due Date:</strong> ${new Date(followUp.dueDate).toLocaleDateString()}</p>
        <form id="statusForm">
            <div class="form-group">
                <label for="newStatus">New Status:</label>
                <select id="newStatus" name="status" required>
                    <option value="PENDING" ${followUp.status === 'PENDING' ? 'selected' : ''}>Pending</option>
                    <option value="DONE" ${followUp.status === 'DONE' ? 'selected' : ''}>Done</option>
                    <option value="SNOOZED" ${followUp.status === 'SNOOZED' ? 'selected' : ''}>Snoozed</option>
                    <option value="OVERDUE" ${followUp.status === 'OVERDUE' ? 'selected' : ''}>Overdue</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Update Status</button>
            </div>
        </form>
    `;
    
    showModal(formContent);
    
    document.getElementById('statusForm').addEventListener('submit', function(e) {
        e.preventDefault();
        updateFollowUpStatusData(followUpId);
    });
}

async function updateFollowUpStatusData(followUpId) {
    const newStatus = document.getElementById('newStatus').value;
    
    try {
        // Update status offline
        const followUpIndex = followUps.findIndex(f => f.id === followUpId);
        if (followUpIndex !== -1) {
            followUps[followUpIndex].status = newStatus;
            
            // Save to localStorage
            saveFollowUpsToStorage();
            
            showToast('Follow-up status updated successfully!', 'success');
            closeModal();
            loadFollowUps();
        } else {
            showToast('Follow-up not found', 'error');
        }
    } catch (error) {
        console.error('Error updating follow-up status:', error);
        showToast('Error updating follow-up status', 'error');
    }
}

async function loadOverdueFollowUps() {
    try {
        // Filter overdue follow-ups offline
        const now = new Date();
        const overdueFollowUps = followUps.filter(f => 
            f.userId === currentUser?.id && 
            new Date(f.dueDate) < now && 
            f.status !== 'DONE'
        );
        
        // Display only overdue follow-ups
        renderFollowUpsTable(overdueFollowUps);
        showToast(`Found ${overdueFollowUps.length} overdue follow-ups!`, 'info');
    } catch (error) {
        console.error('Error loading overdue follow-ups:', error);
        showToast('Error loading overdue follow-ups', 'error');
    }
}

// Email Reply Generation
async function generateReply(emailId) {
    try {
        // Find the email to reply to
        const originalEmail = emails.find(e => e.id === emailId);
        if (!originalEmail) {
            showToast('Email not found', 'error');
            return;
        }
        
        // Generate reply offline using smart templates
        const reply = generateSmartReply(originalEmail);
        showReplyModal(reply);
        
    } catch (error) {
        console.error('Error generating reply:', error);
        showToast('Error generating reply: ' + error.message, 'error');
    }
}

function generateSmartReply(originalEmail) {
    const subject = originalEmail.subject.toLowerCase();
    const body = originalEmail.body.toLowerCase();
    
    // Analyze email content to determine reply type
    let replyType = 'General';
    let suggestedTone = 'Professional';
    let replySubject = '';
    let replyBody = '';
    
    // Meeting-related keywords
    if (subject.includes('meeting') || body.includes('meeting') || 
        subject.includes('schedule') || body.includes('schedule') ||
        body.includes('appointment') || subject.includes('appointment')) {
        
        replyType = 'Meeting Response';
        replySubject = 'Re: ' + originalEmail.subject;
        replyBody = `Hi ${originalEmail.sender.split('@')[0]},

Thank you for your email regarding the meeting request.

I'd be happy to schedule a meeting with you. Please let me know what time works best for you, and I'll check my availability.

Looking forward to hearing from you.

Best regards,
${getCurrentUser().name}`;
    }
    
    // Question or inquiry
    else if (body.includes('?') || subject.includes('question') || 
             subject.includes('inquiry') || body.includes('help') ||
             body.includes('information')) {
        
        replyType = 'Information Response';
        replySubject = 'Re: ' + originalEmail.subject;
        replyBody = `Hi ${originalEmail.sender.split('@')[0]},

Thank you for reaching out with your inquiry.

I've received your message and will get back to you with the information you requested as soon as possible.

If you have any urgent questions in the meantime, please don't hesitate to contact me.

Best regards,
${getCurrentUser().name}`;
    }
    
    // Thank you or appreciation
    else if (body.includes('thank') || body.includes('appreciate') ||
             subject.includes('thank')) {
        
        replyType = 'Acknowledgment';
        suggestedTone = 'Friendly';
        replySubject = 'Re: ' + originalEmail.subject;
        replyBody = `Hi ${originalEmail.sender.split('@')[0]},

You're very welcome! I'm glad I could help.

Please don't hesitate to reach out if you need anything else in the future.

Best regards,
${getCurrentUser().name}`;
    }
    
    // Follow-up or status update
    else if (body.includes('update') || body.includes('status') ||
             body.includes('progress') || subject.includes('follow')) {
        
        replyType = 'Status Update';
        replySubject = 'Re: ' + originalEmail.subject;
        replyBody = `Hi ${originalEmail.sender.split('@')[0]},

Thank you for your follow-up email.

I wanted to provide you with an update on the current status. I'll have more information available shortly and will keep you informed of any developments.

Please let me know if you have any specific questions or concerns.

Best regards,
${getCurrentUser().name}`;
    }
    
    // Urgent or important
    else if (body.includes('urgent') || body.includes('asap') ||
             subject.includes('urgent') || subject.includes('important')) {
        
        replyType = 'Urgent Response';
        suggestedTone = 'Professional';
        replySubject = 'Re: ' + originalEmail.subject;
        replyBody = `Hi ${originalEmail.sender.split('@')[0]},

I've received your urgent message and understand the time-sensitive nature of this matter.

I'm looking into this immediately and will provide you with an update as soon as possible.

Thank you for bringing this to my attention.

Best regards,
${getCurrentUser().name}`;
    }
    
    // Default general response
    else {
        replyType = 'General Response';
        replySubject = 'Re: ' + originalEmail.subject;
        replyBody = `Hi ${originalEmail.sender.split('@')[0]},

Thank you for your email.

I've received your message and will review it carefully. I'll get back to you with a response soon.

Please let me know if you have any additional questions or if there's anything else I can help you with.

Best regards,
${getCurrentUser().name}`;
    }
    
    return {
        type: replyType,
        suggestedTone: suggestedTone,
        subject: replySubject,
        body: replyBody,
        originalEmail: originalEmail
    };
}

function getCurrentUser() {
    return users.find(u => u.id === currentUserId) || {name: 'User'};
}

function showReplyModal(reply) {
    const modalContent = `
        <h3><i class="fas fa-reply"></i> Generated Email Reply</h3>
        <div class="reply-info">
            <div class="reply-type">
                <strong>Reply Type:</strong> <span class="badge badge-info">${reply.type}</span>
            </div>
            <div class="reply-tone">
                <strong>Suggested Tone:</strong> <span class="badge badge-secondary">${reply.suggestedTone}</span>
            </div>
        </div>
        
        <div class="form-group">
            <label for="replySubject">Subject:</label>
            <input type="text" id="replySubject" value="${reply.subject}" class="form-control">
        </div>
        
        <div class="form-group">
            <label for="replyBody">Reply Body:</label>
            <textarea id="replyBody" rows="12" class="form-control">${reply.body}</textarea>
        </div>
        
        <div class="form-actions">
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Close</button>
            <button type="button" class="btn btn-primary" onclick="copyReply()">
                <i class="fas fa-copy"></i> Copy Reply
            </button>
            <button type="button" class="btn btn-success" onclick="sendReply(${reply.originalEmail.id})">
                <i class="fas fa-paper-plane"></i> Send Reply
            </button>
        </div>
    `;
    
    showModal(modalContent);
}

function copyReply() {
    const subject = document.getElementById('replySubject').value;
    const body = document.getElementById('replyBody').value;
    
    const fullReply = `Subject: ${subject}\n\n${body}`;
    
    navigator.clipboard.writeText(fullReply).then(() => {
        showToast('Reply copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy: ', err);
        showToast('Failed to copy to clipboard', 'error');
    });
}

function sendReply(originalEmailId) {
    const subject = document.getElementById('replySubject').value.trim();
    const body = document.getElementById('replyBody').value.trim();
    
    if (!subject || !body) {
        showToast('Please fill in both subject and body', 'error');
        return;
    }
    
    try {
        // Find the original email
        const originalEmail = emails.find(e => e.id === originalEmailId);
        if (!originalEmail) {
            showToast('Original email not found', 'error');
            return;
        }
        
        // Create reply email in the system
        const newEmailId = Math.max(...emails.map(e => e.id), 0) + 1;
        const currentUser = getCurrentUser();
        
        const replyEmail = {
            id: newEmailId,
            userId: currentUserId,
            sender: currentUser.email,
            recipient: originalEmail.sender,
            subject: subject,
            body: body,
            sentiment: 'Positive',
            category: originalEmail.category || null,
            categoryId: originalEmail.categoryId || null,
            receivedAt: new Date().toISOString(),
            received: new Date().toLocaleDateString(),
            archived: false,
            isReply: true,
            originalEmailId: originalEmailId
        };
        
        // Add to emails array
        emails.push(replyEmail);
        
        showToast('Reply sent successfully!', 'success');
        closeModal();
        
        // Update emails table if we're on emails tab
        if (currentTab === 'emails') {
            renderEmailsTable();
        }
        
        // Also copy to clipboard for external use
        const fullReply = `Subject: ${subject}\n\n${body}`;
        navigator.clipboard.writeText(fullReply).catch(() => {
            // Ignore clipboard errors
        });
        
    } catch (error) {
        console.error('Error sending reply:', error);
        showToast('Error sending reply', 'error');
    }
}

// Standalone Reply Generation
function showStandaloneReplyForm() {
    const formContent = `
        <h3><i class="fas fa-magic"></i> Generate Email Reply</h3>
        <p>Enter the email details to generate an intelligent reply:</p>
        
        <div class="form-group">
            <label for="standaloneSubject">Original Email Subject:</label>
            <input type="text" id="standaloneSubject" placeholder="Enter the original email subject" required>
        </div>
        
        <div class="form-group">
            <label for="standaloneBody">Original Email Body:</label>
            <textarea id="standaloneBody" rows="6" placeholder="Enter the original email content" required></textarea>
        </div>
        
        <div class="form-group">
            <label for="standaloneSender">Sender Email:</label>
            <input type="email" id="standaloneSender" placeholder="sender@example.com" required>
        </div>
        
        <div class="form-actions">
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
            <button type="button" class="btn btn-primary" onclick="generateStandaloneReply()">
                <i class="fas fa-magic"></i> Generate Reply
            </button>
        </div>
    `;
    
    showModal(formContent);
}

async function generateStandaloneReply() {
    const subject = document.getElementById('standaloneSubject').value;
    const body = document.getElementById('standaloneBody').value;
    const senderEmail = document.getElementById('standaloneSender').value;
    
    if (!subject || !body || !senderEmail) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    try {
        const reply = await apiCall(`/emails/generate-reply?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}&senderEmail=${encodeURIComponent(senderEmail)}`, 'POST');
        showReplyModal(reply);
    } catch (error) {
        console.error('Error generating reply:', error);
        showToast('Error generating reply: ' + error.message, 'error');
    }
}

// Initial data loading
async function loadInitialData() {
    await Promise.all([
        loadUsers(),
        loadCategories()
    ]);
}

// ================ EMAIL SEARCH & FILTER FUNCTIONALITY ================

let originalEmails = []; // Store original email data for search reset
let currentSearchQuery = '';
let activeFilters = {
    category: '',
    sentiment: '',
    status: ''
};

// Global search function - searches across subject, sender, content
function performGlobalSearch() {
    const searchTerm = document.getElementById('globalSearch').value.trim().toLowerCase();
    currentSearchQuery = searchTerm;
    
    if (!searchTerm) {
        renderEmailsTable();
        updateSearchResults(emails.filter(e => e.userId === currentUserId).length, 'all emails');
        return;
    }
    
    const userEmails = emails.filter(e => e.userId === currentUserId);
    const searchResults = userEmails.filter(email => {
        return (
            email.subject.toLowerCase().includes(searchTerm) ||
            email.senderEmail.toLowerCase().includes(searchTerm) ||
            email.recipientEmail.toLowerCase().includes(searchTerm) ||
            (email.body && email.body.toLowerCase().includes(searchTerm)) ||
            (email.category && email.category.toLowerCase().includes(searchTerm))
        );
    });
    
    renderEmailsTable(searchResults);
    updateSearchResults(searchResults.length, `results for "${searchTerm}"`);
    
    if (searchResults.length === 0) {
        showToast(`No emails found for "${searchTerm}"`, 'info');
    }
}

// Apply category, sentiment, and status filters
function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sentimentFilter = document.getElementById('sentimentFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    activeFilters = {
        category: categoryFilter,
        sentiment: sentimentFilter,
        status: statusFilter
    };
    
    let filteredEmails = emails.filter(e => e.userId === currentUserId);
    
    // Apply global search if active
    if (currentSearchQuery) {
        filteredEmails = filteredEmails.filter(email => {
            return (
                email.subject.toLowerCase().includes(currentSearchQuery) ||
                email.senderEmail.toLowerCase().includes(currentSearchQuery) ||
                email.recipientEmail.toLowerCase().includes(currentSearchQuery) ||
                (email.body && email.body.toLowerCase().includes(currentSearchQuery)) ||
                (email.category && email.category.toLowerCase().includes(currentSearchQuery))
            );
        });
    }
    
    // Apply category filter
    if (categoryFilter) {
        filteredEmails = filteredEmails.filter(email => 
            email.category === categoryFilter
        );
    }
    
    // Apply sentiment filter
    if (sentimentFilter) {
        filteredEmails = filteredEmails.filter(email => 
            email.sentiment === sentimentFilter
        );
    }
    
    // Apply status filter (archived/active)
    if (statusFilter !== '') {
        const isArchived = statusFilter === 'true';
        filteredEmails = filteredEmails.filter(email => 
            email.archived === isArchived
        );
    }
    
    renderEmailsTable(filteredEmails);
    
    // Build filter description
    const filterDescriptions = [];
    if (categoryFilter) filterDescriptions.push(`Category: ${categoryFilter}`);
    if (sentimentFilter) filterDescriptions.push(`Sentiment: ${sentimentFilter}`);
    if (statusFilter !== '') filterDescriptions.push(`Status: ${statusFilter === 'true' ? 'Archived' : 'Active'}`);
    if (currentSearchQuery) filterDescriptions.push(`Search: "${currentSearchQuery}"`);
    
    const filterText = filterDescriptions.length > 0 
        ? `filtered by ${filterDescriptions.join(', ')}` 
        : 'all emails';
    
    updateSearchResults(filteredEmails.length, filterText);
    
    if (filteredEmails.length === 0) {
        showToast('No emails match the selected filters', 'info');
    }
}

// Clear all search and filters
function clearSearch() {
    // Clear search input
    document.getElementById('globalSearch').value = '';
    
    // Reset filters
    document.getElementById('categoryFilter').value = '';
    document.getElementById('sentimentFilter').value = '';
    document.getElementById('statusFilter').value = '';
    
    // Reset internal state
    currentSearchQuery = '';
    activeFilters = { category: '', sentiment: '', status: '' };
    
    // Show all emails
    renderEmailsTable();
    updateSearchResults(emails.filter(e => e.userId === currentUserId).length, 'all emails');
    
    showToast('Search and filters cleared', 'success');
}

// Advanced keyword search with multiple keywords
function searchByKeywords(keywords) {
    if (!keywords || keywords.length === 0) {
        renderEmailsTable();
        return;
    }
    
    const userEmails = emails.filter(e => e.userId === currentUserId);
    const keywordArray = keywords.toLowerCase().split(' ').filter(k => k.length > 0);
    
    const results = userEmails.filter(email => {
        const searchableText = `${email.subject} ${email.senderEmail} ${email.recipientEmail} ${email.body || ''} ${email.category || ''}`.toLowerCase();
        
        // Check if ALL keywords are present (AND search)
        return keywordArray.every(keyword => searchableText.includes(keyword));
    });
    
    renderEmailsTable(results);
    updateSearchResults(results.length, `results for keywords: ${keywords}`);
    
    return results;
}

// Search by sentiment with additional context
function searchBySentiment(sentiment) {
    if (!sentiment) {
        renderEmailsTable();
        return;
    }
    
    const userEmails = emails.filter(e => e.userId === currentUserId);
    const results = userEmails.filter(email => email.sentiment === sentiment);
    
    renderEmailsTable(results);
    updateSearchResults(results.length, `${sentiment.toLowerCase()} emails`);
    
    return results;
}

// Search by category
function searchByCategory(category) {
    if (!category) {
        renderEmailsTable();
        return;
    }
    
    const userEmails = emails.filter(e => e.userId === currentUserId);
    const results = userEmails.filter(email => email.category === category);
    
    renderEmailsTable(results);
    updateSearchResults(results.length, `${category.toLowerCase()} emails`);
    
    return results;
}

// Update search results display
function updateSearchResults(count, description) {
    const resultsElement = document.getElementById('searchResults');
    if (resultsElement) {
        resultsElement.textContent = `${count} ${description}`;
    }
}

// Enhanced email table rendering with search highlighting
function renderEmailsTableWithHighlight(emailsToRender, searchTerm = '') {
    const tbody = document.getElementById('emailsTableBody');
    if (!tbody) return;
    
    const emailsToShow = emailsToRender || emails.filter(e => e.userId === currentUserId);
    
    tbody.innerHTML = emailsToShow.map(email => {
        // Highlight search terms
        const highlightText = (text, term) => {
            if (!term || !text) return text;
            const regex = new RegExp(`(${term})`, 'gi');
            return text.replace(regex, '<mark>$1</mark>');
        };
        
        const subject = searchTerm ? highlightText(email.subject, searchTerm) : email.subject;
        const senderEmail = searchTerm ? highlightText(email.senderEmail, searchTerm) : email.senderEmail;
        
        return `
            <tr class="${email.archived ? 'archived-row' : ''}">
                <td>${email.id}</td>
                <td>${senderEmail}</td>
                <td>${email.recipientEmail}</td>
                <td class="subject-cell">${subject}</td>
                <td><span class="category-badge category-${email.category?.toLowerCase() || 'uncategorized'}">${email.category || 'Uncategorized'}</span></td>
                <td><span class="sentiment-badge sentiment-${email.sentiment?.toLowerCase() || 'neutral'}">${email.sentiment || 'Neutral'}</span></td>
                <td>${new Date(email.receivedDate).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-secondary" onclick="viewEmail(${email.id})" title="View Email">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-info" onclick="generateReply(${email.id})" title="Generate Reply">
                            <i class="fas fa-reply"></i>
                        </button>
                        <button class="btn btn-sm ${email.archived ? 'btn-success' : 'btn-warning'}" 
                                onclick="toggleArchiveEmail(${email.id})" 
                                title="${email.archived ? 'Unarchive' : 'Archive'}">
                            <i class="fas fa-${email.archived ? 'inbox' : 'archive'}"></i>
                        </button>
                        <button class="btn btn-sm btn-primary" onclick="editEmail(${email.id})" title="Edit Email">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteEmail(${email.id})" title="Delete Email">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// Event listeners for real-time search
document.addEventListener('DOMContentLoaded', function() {
    // Add event listener for Enter key on global search
    const globalSearchInput = document.getElementById('globalSearch');
    if (globalSearchInput) {
        globalSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performGlobalSearch();
            }
        });
        
        // Real-time search as user types (with debounce)
        let searchTimeout;
        globalSearchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                if (this.value.length > 2 || this.value.length === 0) {
                    performGlobalSearch();
                }
            }, 300);
        });
    }
});

// Legacy function compatibility (keep existing functionality working)
function searchEmails() {
    performGlobalSearch();
}

function searchEmailsBySubject() {
    performGlobalSearch();
}

function searchEmailsByKeywords() {
    const searchTerm = document.getElementById('globalSearch').value.trim();
    if (searchTerm) {
        searchByKeywords(searchTerm);
    }
}

// View email details
function viewEmail(emailId) {
    const email = emails.find(e => e.id === emailId);
    if (!email) {
        showToast('Email not found', 'error');
        return;
    }
    
    const modalContent = `
        <h3>Email Details</h3>
        <div class="email-details">
            <div class="detail-row">
                <strong>From:</strong> ${email.senderEmail || email.sender}
            </div>
            <div class="detail-row">
                <strong>To:</strong> ${email.recipientEmail || email.recipient}
            </div>
            <div class="detail-row">
                <strong>Subject:</strong> ${email.subject}
            </div>
            <div class="detail-row">
                <strong>Category:</strong> <span class="category-badge category-${(email.category || 'uncategorized').toLowerCase()}">${email.category || 'Uncategorized'}</span>
            </div>
            <div class="detail-row">
                <strong>Sentiment:</strong> <span class="sentiment-badge sentiment-${(email.sentiment || 'neutral').toLowerCase()}">${email.sentiment || 'Neutral'}</span>
            </div>
            <div class="detail-row">
                <strong>Received:</strong> ${new Date(email.receivedDate || email.receivedAt).toLocaleString()}
            </div>
            <div class="detail-row">
                <strong>Status:</strong> ${email.archived ? 'Archived' : 'Active'}
            </div>
            <div class="detail-row">
                <strong>Body:</strong>
                <div class="email-body">${email.body || 'No content available'}</div>
            </div>
        </div>
        <div class="form-actions">
            <button type="button" class="btn btn-secondary" onclick="closeModal()">Close</button>
            <button type="button" class="btn btn-info" onclick="closeModal(); generateReply(${emailId});">
                <i class="fas fa-reply"></i> Generate Reply
            </button>
        </div>
    `;
    
    showModal(modalContent);
}

// Toggle email archive status
function toggleArchiveEmail(emailId) {
    const emailIndex = emails.findIndex(e => e.id === emailId);
    if (emailIndex === -1) {
        showToast('Email not found', 'error');
        return;
    }
    
    emails[emailIndex].archived = !emails[emailIndex].archived;
    const status = emails[emailIndex].archived ? 'archived' : 'unarchived';
    
    // Save to localStorage
    saveEmailsToStorage();
    
    showToast(`Email ${status} successfully!`, 'success');
    
    // Re-apply current search/filters
    if (currentSearchQuery || activeFilters.category || activeFilters.sentiment || activeFilters.status !== '') {
        applyFilters();
    } else {
        renderEmailsTable();
    }
}
