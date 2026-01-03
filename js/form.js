
        document.addEventListener('DOMContentLoaded', function() {
            const enquiryBtn = document.querySelector('.enquiry-btn');
            const closeBtn = document.querySelector('.close-btn');
            const overlay = document.querySelector('.overlay');
            const sideMenu = document.querySelector('.side-menu');
            const enquiryForm = document.getElementById('enquiryForm');

            // Open side menu
            enquiryBtn.addEventListener('click', function() {
                sideMenu.classList.add('active');
                overlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });

            // Close side menu
            function closeMenu() {
                sideMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }

            closeBtn.addEventListener('click', closeMenu);
            overlay.addEventListener('click', closeMenu);

            // Form submission
            enquiryForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Here you would typically send the form data to a server
                // For demonstration, we'll just show an alert and close the form
                alert('Thank you for your enquiry! We will contact you soon.');
                closeMenu();
                enquiryForm.reset();
            });

            // Close when pressing Escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && sideMenu.classList.contains('active')) {
                    closeMenu();
                }
            });
        });

