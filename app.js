/* // --- Navigation Logic ---
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section-content').forEach(section => {
        section.classList.add('hidden');
    });

    // Show selected section
    const activeSection = document.getElementById(sectionId);
    activeSection.classList.remove('hidden');
    activeSection.classList.add('fade-in');

    // Update Header Title
    document.getElementById('pageTitle').innerText = sectionId.charAt(0).toUpperCase() + sectionId.slice(1);

    // Close mobile menu if open
    closeMobileMenu();
}

// --- Mobile Sidebar Toggle ---
function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobileMenuOverlay');
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
}

function closeMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobileMenuOverlay');
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
}

// --- Modal Management ---
function openContactModal() {
    document.getElementById('contactModal').classList.remove('hidden');
}

function closeContactModal() {
    document.getElementById('contactModal').classList.add('hidden');
}

// --- Charts Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Dashboard Activity Chart
    const ctx = document.getElementById('messageChart')?.getContext('2d');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Messages Sent',
                    data: [1200, 1900, 1500, 2500, 2200, 3000, 2800],
                    borderColor: '#25D366',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(37, 211, 102, 0.1)'
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { display: false } }
            }
        });
    }
}); */

// WhatsApp Automation Hub - Main JavaScript Application

// Global variables
let currentSection = 'dashboard';
let contacts = [];
let templates = [];
let automations = [];
let campaigns = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadDashboardData();
    initializeCharts();
});

// Initialize app
function initializeApp() {
    // Show dashboard by default
    showSection('dashboard');
    
    // Load sample data
    loadSampleData();
    
    // Initialize tables if they don't exist
    initializeTables();
}

// Setup event listeners
function setupEventListeners() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Template form
    const templateForm = document.getElementById('templateForm');
    if (templateForm) {
        templateForm.addEventListener('submit', handleTemplateSubmit);
    }
    
    // Contact search
    const contactSearch = document.getElementById('contactSearch');
    if (contactSearch) {
        contactSearch.addEventListener('input', handleContactSearch);
    }
}

// Initialize database tables
async function initializeTables() {
    try {
        // Define table schemas
        const contactsSchema = {
            name: 'contacts',
            fields: [
                { name: 'id', type: 'text', description: 'Unique identifier' },
                { name: 'name', type: 'text', description: 'Contact name' },
                { name: 'phone', type: 'text', description: 'Phone number' },
                { name: 'tags', type: 'array', description: 'Contact tags' },
                { name: 'status', type: 'text', description: 'Contact status', options: ['active', 'inactive'] },
                { name: 'created_at', type: 'datetime', description: 'Creation timestamp' }
            ]
        };
        
        const templatesSchema = {
            name: 'templates',
            fields: [
                { name: 'id', type: 'text', description: 'Unique identifier' },
                { name: 'name', type: 'text', description: 'Template name' },
                { name: 'content', type: 'rich_text', description: 'Message content' },
                { name: 'category', type: 'text', description: 'Template category', options: ['marketing', 'transactional', 'support', 'greeting'] },
                { name: 'created_at', type: 'datetime', description: 'Creation timestamp' }
            ]
        };
        
        const automationsSchema = {
            name: 'automations',
            fields: [
                { name: 'id', type: 'text', description: 'Unique identifier' },
                { name: 'name', type: 'text', description: 'Automation name' },
                { name: 'trigger', type: 'text', description: 'Trigger condition' },
                { name: 'template_id', type: 'text', description: 'Associated template' },
                { name: 'status', type: 'text', description: 'Automation status', options: ['active', 'inactive'] },
                { name: 'created_at', type: 'datetime', description: 'Creation timestamp' }
            ]
        };
        
        const campaignsSchema = {
            name: 'campaigns',
            fields: [
                { name: 'id', type: 'text', description: 'Unique identifier' },
                { name: 'name', type: 'text', description: 'Campaign name' },
                { name: 'template_id', type: 'text', description: 'Template ID' },
                { name: 'target_contacts', type: 'array', description: 'Target contact IDs' },
                { name: 'schedule_time', type: 'datetime', description: 'Scheduled time' },
                { name: 'status', type: 'text', description: 'Campaign status', options: ['draft', 'scheduled', 'running', 'completed'] },
                { name: 'created_at', type: 'datetime', description: 'Creation timestamp' }
            ]
        };
        
        // Update table schemas
        await fetch('/tables/contacts', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(contactsSchema)
        });
        
        await fetch('/tables/templates', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(templatesSchema)
        });
        
        await fetch('/tables/automations', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(automationsSchema)
        });
        
        await fetch('/tables/campaigns', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(campaignsSchema)
        });
        
    } catch (error) {
        console.warn('Table initialization failed, using local storage:', error);
    }
}

// Load sample data
function loadSampleData() {
    contacts = [
        { id: '1', name: 'John Smith', phone: '+1 234-567-8900', tags: ['customer', 'vip'], status: 'active', created_at: new Date().toISOString() },
        { id: '2', name: 'Sarah Johnson', phone: '+1 234-567-8901', tags: ['lead'], status: 'active', created_at: new Date().toISOString() },
        { id: '3', name: 'Mike Davis', phone: '+1 234-567-8902', tags: ['customer'], status: 'active', created_at: new Date().toISOString() }
    ];
    
    templates = [
        { id: '1', name: 'Welcome Message', content: 'Hi {{name}}! Welcome to our business. How can we help you today?', category: 'greeting', created_at: new Date().toISOString() },
        { id: '2', name: 'Special Offer', content: 'Hello {{name}}! Check out our special offer just for you. Limited time only!', category: 'marketing', created_at: new Date().toISOString() },
        { id: '3', name: 'Support Response', content: 'Hi {{name}}, thank you for contacting support. We\'ll get back to you within 24 hours.', category: 'support', created_at: new Date().toISOString() }
    ];
    
    automations = [
        { id: '1', name: 'New Customer Welcome', trigger: 'new_contact', template_id: '1', status: 'active', created_at: new Date().toISOString() },
        { id: '2', name: 'Birthday Greeting', trigger: 'birthday', template_id: '1', status: 'active', created_at: new Date().toISOString() }
    ];
    
    campaigns = [
        { id: '1', name: 'Summer Sale 2024', template_id: '2', target_contacts: ['1', '2'], schedule_time: new Date().toISOString(), status: 'scheduled', created_at: new Date().toISOString() }
    ];
}

// Show section
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section-content').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show selected section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.remove('hidden');
        selectedSection.classList.add('fade-in');
    }
    
    // Update navigation
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('bg-blue-50', 'text-blue-700');
        link.classList.add('hover:bg-gray-100', 'text-gray-700');
    });
    
    // Highlight active navigation item
    const activeLink = document.querySelector(`nav a[onclick="showSection('${sectionId}')"]`);
    if (activeLink) {
        activeLink.classList.add('bg-blue-50', 'text-blue-700');
        activeLink.classList.remove('hover:bg-gray-100', 'text-gray-700');
    }
    
    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'contacts': 'Contact Management',
        'templates': 'Message Templates',
        'automation': 'Automation Workflows',
        'campaigns': 'Campaigns',
        'analytics': 'Analytics',
        'settings': 'Settings'
    };
    
    document.getElementById('pageTitle').textContent = titles[sectionId] || 'Dashboard';
    currentSection = sectionId;
    
    // Load section-specific data
    loadSectionData(sectionId);
}

// Load section-specific data
async function loadSectionData(sectionId) {
    switch(sectionId) {
        case 'contacts':
            await loadContacts();
            break;
        case 'templates':
            await loadTemplates();
            break;
        case 'automation':
            await loadAutomations();
            break;
        case 'campaigns':
            await loadCampaigns();
            break;
        case 'analytics':
            await loadAnalytics();
            break;
    }
}

// Dashboard functions
function loadDashboardData() {
    // Simulate real-time data updates
    setInterval(() => {
        updateDashboardMetrics();
    }, 5000);
}

function updateDashboardMetrics() {
    // Simulate small changes in metrics
    const contactsElement = document.getElementById('totalContacts');
    const messagesElement = document.getElementById('messagesSent');
    const automationsElement = document.getElementById('activeAutomations');
    const responseElement = document.getElementById('responseRate');
    
    if (contactsElement) {
        const currentValue = parseInt(contactsElement.textContent.replace(',', ''));
        const newValue = currentValue + Math.floor(Math.random() * 3);
        contactsElement.textContent = newValue.toLocaleString();
    }
    
    if (messagesElement) {
        const currentValue = parseInt(messagesElement.textContent.replace(',', ''));
        const newValue = currentValue + Math.floor(Math.random() * 50);
        messagesElement.textContent = newValue.toLocaleString();
    }
}

// Initialize charts
function initializeCharts() {
    // Message activity chart
    const messageCtx = document.getElementById('messageChart');
    if (messageCtx) {
        new Chart(messageCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Messages Sent',
                    data: [1200, 1900, 1500, 2100, 2300, 1800, 2000],
                    borderColor: '#25D366',
                    backgroundColor: 'rgba(37, 211, 102, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}

// Contacts functions
async function loadContacts() {
    try {
        const response = await fetch('/tables/contacts');
        const data = await response.json();
        contacts = data.data || contacts;
    } catch (error) {
        console.warn('Failed to load contacts from API, using local data:', error);
    }
    
    renderContacts();
}

function renderContacts() {
    const tbody = document.getElementById('contactsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = contacts.map(contact => `
        <tr>
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center mr-3">
                        <i class="fas fa-user text-gray-600 text-sm"></i>
                    </div>
                    <div>
                        <div class="text-sm font-medium text-gray-900">${contact.name}</div>
                        <div class="text-sm text-gray-500">Added ${new Date(contact.created_at).toLocaleDateString()}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${contact.phone}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex flex-wrap gap-1">
                    ${contact.tags.map(tag => `<span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">${tag}</span>`).join('')}
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${contact.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${contact.status}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <button onclick="editContact('${contact.id}')" class="text-blue-600 hover:text-blue-900 mr-3">
                    <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteContact('${contact.id}')" class="text-red-600 hover:text-red-900">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function openContactModal() {
    document.getElementById('contactModal').classList.remove('hidden');
}

function closeContactModal() {
    document.getElementById('contactModal').classList.add('hidden');
    document.getElementById('contactForm').reset();
}

async function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('contactName').value,
        phone: document.getElementById('contactPhone').value,
        tags: document.getElementById('contactTags').value.split(',').map(tag => tag.trim()).filter(tag => tag),
        status: 'active',
        created_at: new Date().toISOString()
    };
    
    try {
        const response = await fetch('/tables/contacts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            await loadContacts();
            closeContactModal();
            showNotification('Contact added successfully!', 'success');
        }
    } catch (error) {
        console.warn('Failed to save contact to API, adding to local data:', error);
        contacts.push({ id: Date.now().toString(), ...formData });
        renderContacts();
        closeContactModal();
        showNotification('Contact added successfully!', 'success');
    }
}

function handleContactSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredContacts = contacts.filter(contact => 
        contact.name.toLowerCase().includes(searchTerm) ||
        contact.phone.includes(searchTerm) ||
        contact.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    
    const tbody = document.getElementById('contactsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = filteredContacts.map(contact => `
        <tr>
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center mr-3">
                        <i class="fas fa-user text-gray-600 text-sm"></i>
                    </div>
                    <div>
                        <div class="text-sm font-medium text-gray-900">${contact.name}</div>
                        <div class="text-sm text-gray-500">Added ${new Date(contact.created_at).toLocaleDateString()}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${contact.phone}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex flex-wrap gap-1">
                    ${contact.tags.map(tag => `<span class="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">${tag}</span>`).join('')}
                </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${contact.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${contact.status}
                </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <button onclick="editContact('${contact.id}')" class="text-blue-600 hover:text-blue-900 mr-3">
                    <i class="fas fa-edit"></i>
                </button>
                <button onclick="deleteContact('${contact.id}')" class="text-red-600 hover:text-red-900">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Templates functions
async function loadTemplates() {
    try {
        const response = await fetch('/tables/templates');
        const data = await response.json();
        templates = data.data || templates;
    } catch (error) {
        console.warn('Failed to load templates from API, using local data:', error);
    }
    
    renderTemplates();
}

function renderTemplates() {
    const grid = document.getElementById('templatesGrid');
    if (!grid) return;
    
    grid.innerHTML = templates.map(template => `
        <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div class="flex justify-between items-start mb-4">
                <h4 class="text-lg font-semibold text-gray-900">${template.name}</h4>
                <span class="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">${template.category}</span>
            </div>
            <p class="text-gray-600 mb-4">${template.content}</p>
            <div class="flex justify-between items-center">
                <span class="text-sm text-gray-500">Created ${new Date(template.created_at).toLocaleDateString()}</span>
                <div class="space-x-2">
                    <button onclick="editTemplate('${template.id}')" class="text-blue-600 hover:text-blue-900">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteTemplate('${template.id}')" class="text-red-600 hover:text-red-900">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function openTemplateModal() {
    document.getElementById('templateModal').classList.remove('hidden');
}

function closeTemplateModal() {
    document.getElementById('templateModal').classList.add('hidden');
    document.getElementById('templateForm').reset();
}

async function handleTemplateSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('templateName').value,
        content: document.getElementById('templateContent').value,
        category: document.getElementById('templateCategory').value,
        created_at: new Date().toISOString()
    };
    
    try {
        const response = await fetch('/tables/templates', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            await loadTemplates();
            closeTemplateModal();
            showNotification('Template created successfully!', 'success');
        }
    } catch (error) {
        console.warn('Failed to save template to API, adding to local data:', error);
        templates.push({ id: Date.now().toString(), ...formData });
        renderTemplates();
        closeTemplateModal();
        showNotification('Template created successfully!', 'success');
    }
}

// Automation functions
async function loadAutomations() {
    try {
        const response = await fetch('/tables/automations');
        const data = await response.json();
        automations = data.data || automations;
    } catch (error) {
        console.warn('Failed to load automations from API, using local data:', error);
    }
    
    renderAutomations();
}

function renderAutomations() {
    const list = document.getElementById('automationList');
    if (!list) return;
    
    list.innerHTML = automations.map(automation => `
        <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h4 class="text-lg font-semibold text-gray-900">${automation.name}</h4>
                    <p class="text-gray-600">Trigger: ${automation.trigger}</p>
                </div>
                <div class="flex items-center space-x-2">
                    <span class="px-2 py-1 ${automation.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} text-xs rounded-full">
                        ${automation.status}
                    </span>
                    <button onclick="toggleAutomation('${automation.id}')" class="text-gray-600 hover:text-gray-900">
                        <i class="fas fa-power-off"></i>
                    </button>
                </div>
            </div>
            <div class="flex justify-between items-center">
                <span class="text-sm text-gray-500">Template ID: ${automation.template_id}</span>
                <div class="space-x-2">
                    <button onclick="editAutomation('${automation.id}')" class="text-blue-600 hover:text-blue-900">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteAutomation('${automation.id}')" class="text-red-600 hover:text-red-900">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function openAutomationModal() {
    // Create automation modal dynamically
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50';
    modal.innerHTML = `
        <div class="flex items-center justify-center min-h-screen p-4">
            <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
                <div class="p-6 border-b border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-900">Create Automation</h3>
                </div>
                <form id="automationForm" class="p-6 space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Automation Name</label>
                        <input type="text" id="automationName" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Trigger</label>
                        <select id="automationTrigger" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            <option value="new_contact">New Contact Added</option>
                            <option value="birthday">Contact Birthday</option>
                            <option value="no_response">No Response (24h)</option>
                            <option value="tag_added">Tag Added</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Message Template</label>
                        <select id="automationTemplate" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            ${templates.map(template => `<option value="${template.id}">${template.name}</option>`).join('')}
                        </select>
                    </div>
                    <div class="flex justify-end space-x-3 pt-4">
                        <button type="button" onclick="this.closest('.fixed').remove()" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                        <button type="submit" class="whatsapp-green text-white px-4 py-2 rounded-lg hover:opacity-90">Create Automation</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add form submission handler
    modal.querySelector('#automationForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            name: modal.querySelector('#automationName').value,
            trigger: modal.querySelector('#automationTrigger').value,
            template_id: modal.querySelector('#automationTemplate').value,
            status: 'active',
            created_at: new Date().toISOString()
        };
        
        try {
            const response = await fetch('/tables/automations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                await loadAutomations();
                modal.remove();
                showNotification('Automation created successfully!', 'success');
            }
        } catch (error) {
            console.warn('Failed to save automation to API, adding to local data:', error);
            automations.push({ id: Date.now().toString(), ...formData });
            renderAutomations();
            modal.remove();
            showNotification('Automation created successfully!', 'success');
        }
    });
}

// Campaigns functions
async function loadCampaigns() {
    try {
        const response = await fetch('/tables/campaigns');
        const data = await response.json();
        campaigns = data.data || campaigns;
    } catch (error) {
        console.warn('Failed to load campaigns from API, using local data:', error);
    }
    
    renderCampaigns();
}

function renderCampaigns() {
    const list = document.getElementById('campaignsList');
    if (!list) return;
    
    list.innerHTML = campaigns.map(campaign => `
        <div class="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h4 class="text-lg font-semibold text-gray-900">${campaign.name}</h4>
                    <p class="text-gray-600">Template: ${templates.find(t => t.id === campaign.template_id)?.name || 'Unknown'}</p>
                </div>
                <span class="px-2 py-1 ${campaign.status === 'completed' ? 'bg-green-100 text-green-800' : campaign.status === 'running' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'} text-xs rounded-full">
                    ${campaign.status}
                </span>
            </div>
            <div class="flex justify-between items-center">
                <span class="text-sm text-gray-500">${campaign.target_contacts.length} contacts</span>
                <div class="space-x-2">
                    <button onclick="editCampaign('${campaign.id}')" class="text-blue-600 hover:text-blue-900">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteCampaign('${campaign.id}')" class="text-red-600 hover:text-red-900">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function openCampaignModal() {
    // Create campaign modal dynamically
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50';
    modal.innerHTML = `
        <div class="flex items-center justify-center min-h-screen p-4">
            <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
                <div class="p-6 border-b border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-900">Create Campaign</h3>
                </div>
                <form id="campaignForm" class="p-6 space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Campaign Name</label>
                        <input type="text" id="campaignName" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Message Template</label>
                        <select id="campaignTemplate" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            ${templates.map(template => `<option value="${template.id}">${template.name}</option>`).join('')}
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Schedule Time</label>
                        <input type="datetime-local" id="campaignSchedule" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    </div>
                    <div class="flex justify-end space-x-3 pt-4">
                        <button type="button" onclick="this.closest('.fixed').remove()" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                        <button type="submit" class="whatsapp-green text-white px-4 py-2 rounded-lg hover:opacity-90">Create Campaign</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add form submission handler
    modal.querySelector('#campaignForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            name: modal.querySelector('#campaignName').value,
            template_id: modal.querySelector('#campaignTemplate').value,
            target_contacts: contacts.map(c => c.id), // All contacts for demo
            schedule_time: modal.querySelector('#campaignSchedule').value,
            status: 'scheduled',
            created_at: new Date().toISOString()
        };
        
        try {
            const response = await fetch('/tables/campaigns', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                await loadCampaigns();
                modal.remove();
                showNotification('Campaign created successfully!', 'success');
            }
        } catch (error) {
            console.warn('Failed to save campaign to API, adding to local data:', error);
            campaigns.push({ id: Date.now().toString(), ...formData });
            renderCampaigns();
            modal.remove();
            showNotification('Campaign created successfully!', 'success');
        }
    });
}

// Analytics functions
async function loadAnalytics() {
    // Initialize analytics charts
    initializeAnalyticsCharts();
}

function initializeAnalyticsCharts() {
    // Delivery chart
    const deliveryCtx = document.getElementById('deliveryChart');
    if (deliveryCtx) {
        new Chart(deliveryCtx, {
            type: 'doughnut',
            data: {
                labels: ['Delivered', 'Failed', 'Pending'],
                datasets: [{
                    data: [85, 10, 5],
                    backgroundColor: ['#25D366', '#EF4444', '#F59E0B'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Response chart
    const responseCtx = document.getElementById('responseChart');
    if (responseCtx) {
        new Chart(responseCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Response Rate (%)',
                    data: [75, 82, 78, 85, 90, 88, 87],
                    backgroundColor: '#25D366',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' : 
        type === 'error' ? 'bg-red-500 text-white' : 
        'bg-blue-500 text-white'
    }`;
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation-triangle' : 'info'} mr-2"></i>
            <span>${message}</span>
            <button onclick="this.closest('.fixed').remove()" class="ml-4 text-white hover:text-gray-200">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobileMenuOverlay');
    
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
}

function closeMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobileMenuOverlay');
    
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
}

// CRUD operations for contacts
async function deleteContact(id) {
    if (!confirm('Are you sure you want to delete this contact?')) return;
    
    try {
        const response = await fetch(`/tables/contacts/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            await loadContacts();
            showNotification('Contact deleted successfully!', 'success');
        }
    } catch (error) {
        console.warn('Failed to delete contact from API, removing from local data:', error);
        contacts = contacts.filter(contact => contact.id !== id);
        renderContacts();
        showNotification('Contact deleted successfully!', 'success');
    }
}

function editContact(id) {
    const contact = contacts.find(c => c.id === id);
    if (!contact) return;
    
    // Populate and open modal for editing
    document.getElementById('contactName').value = contact.name;
    document.getElementById('contactPhone').value = contact.phone;
    document.getElementById('contactTags').value = contact.tags.join(', ');
    
    openContactModal();
}

// CRUD operations for templates
async function deleteTemplate(id) {
    if (!confirm('Are you sure you want to delete this template?')) return;
    
    try {
        const response = await fetch(`/tables/templates/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            await loadTemplates();
            showNotification('Template deleted successfully!', 'success');
        }
    } catch (error) {
        console.warn('Failed to delete template from API, removing from local data:', error);
        templates = templates.filter(template => template.id !== id);
        renderTemplates();
        showNotification('Template deleted successfully!', 'success');
    }
}

// CRUD operations for automations
async function deleteAutomation(id) {
    if (!confirm('Are you sure you want to delete this automation?')) return;
    
    try {
        const response = await fetch(`/tables/automations/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            await loadAutomations();
            showNotification('Automation deleted successfully!', 'success');
        }
    } catch (error) {
        console.warn('Failed to delete automation from API, removing from local data:', error);
        automations = automations.filter(automation => automation.id !== id);
        renderAutomations();
        showNotification('Automation deleted successfully!', 'success');
    }
}

function toggleAutomation(id) {
    const automation = automations.find(a => a.id === id);
    if (automation) {
        automation.status = automation.status === 'active' ? 'inactive' : 'active';
        renderAutomations();
        showNotification(`Automation ${automation.status}`, 'success');
    }
}

// CRUD operations for campaigns
async function deleteCampaign(id) {
    if (!confirm('Are you sure you want to delete this campaign?')) return;
    
    try {
        const response = await fetch(`/tables/campaigns/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            await loadCampaigns();
            showNotification('Campaign deleted successfully!', 'success');
        }
    } catch (error) {
        console.warn('Failed to delete campaign from API, removing from local data:', error);
        campaigns = campaigns.filter(campaign => campaign.id !== id);
        renderCampaigns();
        showNotification('Campaign deleted successfully!', 'success');
    }
}

// Export functions for global access
window.showSection = showSection;
window.openContactModal = openContactModal;
window.closeContactModal = closeContactModal;
window.openTemplateModal = openTemplateModal;
window.closeTemplateModal = closeTemplateModal;
window.openAutomationModal = openAutomationModal;
window.openCampaignModal = openCampaignModal;
window.toggleMobileMenu = toggleMobileMenu;
window.closeMobileMenu = closeMobileMenu;
window.editContact = editContact;
window.deleteContact = deleteContact;
window.editTemplate = deleteTemplate; // Placeholder
window.deleteTemplate = deleteTemplate;
window.toggleAutomation = toggleAutomation;
window.editAutomation = deleteAutomation; // Placeholder
window.deleteAutomation = deleteAutomation;
window.editCampaign = deleteCampaign; // Placeholder
window.deleteCampaign = deleteCampaign;