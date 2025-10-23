const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        const closeModalButtons = document.querySelectorAll('.close-modal');
        const showSignup = document.getElementById('showSignup');
        const showLogin = document.getElementById('showLogin');
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');
        const previewContainer = document.getElementById('previewContainer');
        const previewImage = document.getElementById('previewImage');
        const generateBtn = document.getElementById('generateBtn');
        const resultsSection = document.getElementById('resultsSection');
        const resultsContainer = document.getElementById('resultsContainer');
        const startDesignBtn = document.getElementById('startDesignBtn');

        // Modal Functions
        function openModal(modal) {
            modal.style.display = 'flex';
        }

        function closeModal(modal) {
            modal.style.display = 'none';
        }

        // Event Listeners for Modals
        loginBtn.addEventListener('click', () => openModal(loginModal));
        signupBtn.addEventListener('click', () => openModal(signupModal));

        closeModalButtons.forEach(button => {
            button.addEventListener('click', function() {
                const modal = this.closest('.modal');
                closeModal(modal);
            });
        });

        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal(loginModal);
            openModal(signupModal);
        });

        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal(signupModal);
            openModal(loginModal);
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === loginModal) closeModal(loginModal);
            if (e.target === signupModal) closeModal(signupModal);
        });

        // File Upload Handling
        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    previewImage.src = e.target.result;
                    previewContainer.style.display = 'block';
                    uploadArea.style.display = 'none';
                }
                
                reader.readAsDataURL(this.files[0]);
            }
        });

        // Drag and Drop Functionality
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--primary)';
            this.style.backgroundColor = 'var(--light)';
        });

        uploadArea.addEventListener('dragleave', function() {
            this.style.borderColor = 'var(--light-gray)';
            this.style.backgroundColor = 'transparent';
        });

        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.style.borderColor = 'var(--light-gray)';
            this.style.backgroundColor = 'transparent';
            
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                fileInput.files = e.dataTransfer.files;
                
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    previewImage.src = e.target.result;
                    previewContainer.style.display = 'block';
                    uploadArea.style.display = 'none';
                }
                
                reader.readAsDataURL(e.dataTransfer.files[0]);
            }
        });

        // Generate Designs
        generateBtn.addEventListener('click', function() {
            const commandInput = document.getElementById('commandInput');
            
            if (!fileInput.files[0]) {
                alert('Please upload an image first!');
                return;
            }
            
            if (!commandInput.value.trim()) {
                alert('Please describe how you want to redesign your room!');
                return;
            }
            
            // Show loading state
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            this.disabled = true;
            
            // Simulate API call delay
            setTimeout(() => {
                // Reset button
                this.innerHTML = 'Generate Designs';
                this.disabled = false;
                
                // Show results section
                document.getElementById('results').style.display = 'block';
                
                // Scroll to results
                document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
                
                // Generate sample results
                generateSampleResults();
            }, 2000);
        });

        // Generate Sample Results
        function generateSampleResults() {
            resultsContainer.innerHTML = '';
            
            const designs = [
                {
                    title: 'Modern Minimalist',
                    description: 'Clean lines, neutral colors, and functional furniture create a serene and spacious feel.',
                    style: 'modern'
                },
                {
                    title: 'Cozy Comfort',
                    description: 'Warm tones, soft textures, and layered lighting make this space inviting and comfortable.',
                    style: 'cozy'
                },
                {
                    title: 'Contemporary Elegance',
                    description: 'Sleek finishes, bold accents, and artistic elements combine for a sophisticated look.',
                    style: 'contemporary'
                }
            ];
            
            designs.forEach(design => {
                const resultCard = document.createElement('div');
                resultCard.className = 'result-card';
                
                // Generate a placeholder image URL based on the style
                const imageUrl = `https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80`;
                
                resultCard.innerHTML = `
                    <img src="${imageUrl}" alt="${design.title}" class="result-image">
                    <div class="result-info">
                        <h3>${design.title}</h3>
                        <p>${design.description}</p>
                        <button class="btn btn-outline">View Details</button>
                    </div>
                `;
                
                resultsContainer.appendChild(resultCard);
            });
        }

        // Scroll to upload section
        startDesignBtn.addEventListener('click', function() {
            document.getElementById('upload').scrollIntoView({ behavior: 'smooth' });
        });

        // Form Submission
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Login functionality would be implemented with backend integration');
            closeModal(loginModal);
        });

        document.getElementById('signupForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Signup functionality would be implemented with backend integration');
            closeModal(signupModal);
        });