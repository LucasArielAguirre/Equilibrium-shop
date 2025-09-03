 // Initialize Feather icons
    feather.replace();

    // FAQ Accordion functionality
    document.querySelectorAll('.faq-question').forEach(button => {
      button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        const icon = button.querySelector('[data-feather="chevron-down"]');
        
        // Toggle answer visibility
        answer.classList.toggle('hidden');
        
        // Rotate icon
        icon.classList.toggle('rotate-180');
        
        // Close other open FAQs (optional - remove if you want multiple open)
        document.querySelectorAll('.faq-question').forEach(otherButton => {
          if (otherButton !== button) {
            const otherAnswer = otherButton.nextElementSibling;
            const otherIcon = otherButton.querySelector('[data-feather="chevron-down"]');
            otherAnswer.classList.add('hidden');
            otherIcon.classList.remove('rotate-180');
          }
        });
      });
    });

    // Category filtering
    document.querySelectorAll('.category-filter').forEach(button => {
      button.addEventListener('click', () => {
        document.querySelectorAll('.category-filter').forEach(btn => {
          btn.classList.remove('active');
          btn.classList.remove('bg-gradient-to-r', 'from-indigo-800', 'to-purple-800', 'text-white');
          btn.classList.add('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
        });
        
        button.classList.add('active');
        button.classList.remove('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
        button.classList.add('bg-gradient-to-r', 'from-indigo-800', 'to-purple-800', 'text-white');
        
        const category = button.getAttribute('data-category');
        
        document.querySelectorAll('.faq-item').forEach(item => {
          if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });

    document.getElementById('searchFAQ').addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();
      
      document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question span').textContent.toLowerCase();
        const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
        
        if (question.includes(searchTerm) || answer.includes(searchTerm)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
      
      if (searchTerm) {
        document.querySelectorAll('.category-filter').forEach(btn => {
          btn.classList.remove('active');
          btn.classList.remove('bg-gradient-to-r', 'from-indigo-800', 'to-purple-800', 'text-white');
          btn.classList.add('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
        });
      }
    });

    document.querySelectorAll('.category-filter').forEach(button => {
      if (button.classList.contains('active')) {
        button.classList.add('bg-gradient-to-r', 'from-indigo-800', 'to-purple-800', 'text-white');
      } else {
        button.classList.add('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
      }
    });
