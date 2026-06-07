const wordCount = document.getElementById('wordCount');
const textarea = document.getElementById('content');


if ( wordCount ) {
  function updateCount() {
    const words = textarea.value.trim().split(/\s+/).filter(Boolean).length;
  
    wordCount.textContent = `${words} word${words !== 1 ? 's' : ''}`;
  }
  textarea.addEventListener('input', updateCount);
  updateCount();
}

 
    
        // A small, accessible script to toggle the mobile menu.
        document.addEventListener('DOMContentLoaded', function () {
            const navbarToggle = document.getElementById('navbarToggle');
            const navbarMenu = document.getElementById('navbarMenu');

            if (navbarToggle && navbarMenu) {
                navbarToggle.addEventListener('click', function () {
                    navbarToggle.classList.toggle('is-active');
                    navbarMenu.classList.toggle('is-active');
                    const isExpanded = navbarToggle.getAttribute('aria-expanded') === 'true';
                    navbarToggle.setAttribute('aria-expanded', !isExpanded);
                });
            }
        });
  