 const icons = [
            `<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`,
            `<svg width="20" height="20" viewBox="0 0 24 24" fill="white"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
            `<svg width="22" height="22" viewBox="0 0 24 24" fill="white"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>`,
            `<svg width="18" height="18" viewBox="0 0 24 24" fill="white"><circle cx="12" cy="12" r="10"/></svg>`,
            `<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>`,
            `<svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
        ];

        function createFloatingIcons() {
            const container = document.getElementById('bgIcons');
            const count = window.innerWidth < 768 ? 15 : 25;

            for (let i = 0; i < count; i++) {
                const icon = document.createElement('div');
                icon.className = 'floating-icon';
                icon.innerHTML = icons[Math.floor(Math.random() * icons.length)];
                icon.style.left = Math.random() * 100 + '%';
                icon.style.top = Math.random() * 100 + '%';
                icon.style.animationDelay = Math.random() * 10 + 's';
                icon.style.animationDuration = (15 + Math.random() * 10) + 's';
                icon.style.transform = `scale(${0.5 + Math.random() * 1.5})`;
                container.appendChild(icon);
            }
        }

        createFloatingIcons();

        // Form validation
        const form = document.getElementById('signupForm');
        const inputGroups = document.querySelectorAll('.input-group');
        const successOverlay = document.getElementById('successOverlay');

        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        function validateField(input) {
            const group = input.closest('.input-group');
            const field = group.dataset.field;
            let isValid = true;

            if (!input.value.trim()) {
                isValid = false;
            } else if (field === 'email' && !validateEmail(input.value)) {
                isValid = false;
            } else if (field === 'password' && input.value.length < 8) {
                isValid = false;
            }

            if (isValid) {
                group.classList.remove('has-error');
                input.classList.add('success');
                input.classList.remove('error');
            } else {
                group.classList.add('has-error');
                input.classList.add('error');
                input.classList.remove('success');
            }

            return isValid;
        }

        inputGroups.forEach(group => {
            const input = group.querySelector('input');
            
            input.addEventListener('blur', () => {
                if (input.value) {
                    validateField(input);
                }
            });

            input.addEventListener('input', () => {
                group.classList.remove('has-error');
                input.classList.remove('error');
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let allValid = true;
            const inputs = form.querySelectorAll('input');

            inputs.forEach(input => {
                if (!validateField(input)) {
                    allValid = false;
                }
            });

            if (allValid) {
                // Show success
                successOverlay.classList.add('show');
                
                // Reset after delay
                setTimeout(() => {
                    successOverlay.classList.remove('show');
                    form.reset();
                    inputs.forEach(input => {
                        input.classList.remove('success');
                    });
                }, 2500);
            }
        });

        // Keyboard accessibility for terms link
        document.querySelector('.terms a').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
            }
        });