// FAQ Page JavaScript

// Search Functionality
const faqSearch = document.getElementById('faqSearch');
const faqItems = document.querySelectorAll('.faq-item');

if (faqSearch) {
    faqSearch.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        faqItems.forEach(item => {
            const question = item.querySelector('.accordion-button').textContent.toLowerCase();
            const answer = item.querySelector('.accordion-body').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                
                // Highlight search term
                if (searchTerm.length > 0) {
                    item.classList.add('highlight');
                } else {
                    item.classList.remove('highlight');
                }
            } else {
                item.style.display = 'none';
            }
        });
        
        // Show "no results" message if needed
        const visibleItems = Array.from(faqItems).filter(item => item.style.display !== 'none');
        if (visibleItems.length === 0 && searchTerm.length > 0) {
            showNoResults();
        } else {
            hideNoResults();
        }
    });
}

// Category Filter
const categoryCards = document.querySelectorAll('.category-card');

categoryCards.forEach(card => {
    card.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        
        // Remove active class from all cards
        categoryCards.forEach(c => c.classList.remove('active-category'));
        this.classList.add('active-category');
        
        // Filter FAQ items
        faqItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            if (itemCategory === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
        
        // Scroll to FAQ section
        document.querySelector('.accordion').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Show all FAQs on page load
document.addEventListener('DOMContentLoaded', function() {
    faqItems.forEach(item => {
        item.style.display = 'block';
    });
});

// No results message
function showNoResults() {
    let noResultsMsg = document.getElementById('noResultsMsg');
    if (!noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.id = 'noResultsMsg';
        noResultsMsg.className = 'alert alert-info text-center mt-4';
        noResultsMsg.innerHTML = '<i class="bi bi-search"></i> Không tìm thấy kết quả phù hợp. Vui lòng thử từ khóa khác.';
        document.querySelector('.accordion').parentElement.appendChild(noResultsMsg);
    }
    noResultsMsg.style.display = 'block';
}

function hideNoResults() {
    const noResultsMsg = document.getElementById('noResultsMsg');
    if (noResultsMsg) {
        noResultsMsg.style.display = 'none';
    }
}

// Add highlight style
const style = document.createElement('style');
style.textContent = `
    .faq-item.highlight {
        border-left: 3px solid #0d6efd;
        background-color: #f8f9fa;
    }
    
    .category-card {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .category-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .category-card.active-category {
        border: 2px solid #0d6efd;
        background-color: #e7f1ff;
    }
`;
document.head.appendChild(style);

console.log('FAQ page initialized!');
