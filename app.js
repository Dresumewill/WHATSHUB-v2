// --- Navigation Logic ---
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
});