// Dashboard JavaScript with Chart.js

// Sales Chart
const salesCtx = document.getElementById('salesChart');
if (salesCtx) {
    new Chart(salesCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Sales 2024',
                data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 35000, 32000, 38000, 42000, 45000],
                borderColor: '#0d6efd',
                backgroundColor: 'rgba(13, 110, 253, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Sales 2023',
                data: [10000, 15000, 13000, 20000, 18000, 25000, 23000, 28000, 26000, 30000, 33000, 35000],
                borderColor: '#6c757d',
                backgroundColor: 'rgba(108, 117, 125, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

// Traffic Sources Chart
const trafficCtx = document.getElementById('trafficChart');
if (trafficCtx) {
    new Chart(trafficCtx, {
        type: 'doughnut',
        data: {
            labels: ['Direct', 'Social Media', 'Search Engine', 'Referral', 'Email'],
            datasets: [{
                data: [35, 25, 20, 15, 5],
                backgroundColor: [
                    '#0d6efd',
                    '#198754',
                    '#ffc107',
                    '#dc3545',
                    '#6c757d'
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Real-time Stats Update (Simulated)
function updateStats() {
    const statCards = document.querySelectorAll('.stat-card h2');
    statCards.forEach(card => {
        const currentValue = parseInt(card.textContent.replace(/[^0-9]/g, ''));
        const change = Math.floor(Math.random() * 100) - 50;
        const newValue = currentValue + change;
        
        // Animate number change
        animateValue(card, currentValue, newValue, 1000);
    });
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        
        const prefix = element.textContent.includes('$') ? '$' : '';
        element.textContent = prefix + Math.floor(current).toLocaleString();
    }, 16);
}

// Update stats every 30 seconds (optional)
// setInterval(updateStats, 30000);

// Sidebar Active Link
const currentPage = window.location.pathname.split('/').pop();
const sidebarLinks = document.querySelectorAll('.sidebar .nav-link');

sidebarLinks.forEach(link => {
    link.addEventListener('click', function() {
        sidebarLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Notification Badge Animation
const notificationBadge = document.querySelector('.navbar .badge');
if (notificationBadge) {
    setInterval(() => {
        notificationBadge.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            notificationBadge.style.animation = '';
        }, 500);
    }, 5000);
}

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
`;
document.head.appendChild(style);

console.log('Dashboard initialized!');
