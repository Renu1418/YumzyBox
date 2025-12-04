// Function to handle all logic related to the user interface (UI) changes on index.html
function updateNavbarUI() {
    const userDataDiv = document.querySelector('.userdata'); 
    
    if (!userDataDiv) {
        return; 
    }

    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    const signupLink = document.getElementById('signup-link');
    
    // --- Initial Check and UI Update Logic ---
    if (loggedInUser && loggedInUser.name) {
        // Get the first letter of the user's name
        const userInitial = loggedInUser.name.charAt(0).toUpperCase();

        // If a user is logged in: Hide signup and show the dropdown
        if (signupLink) {
            signupLink.style.display = 'none';
        }

        // 1. Create the NEW dropdown structure with the User Initial
        const dropdownHTML = `
            <div class="user-dropdown">
                <button class="user" id="user-icon-btn">
                    ${userInitial} 
                </button>
                <div class="dropdown-content" id="user-menu-dropdown">
                    <span class="user-name-display">${loggedInUser.name}</span>
                    <a href="#" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
                </div>
            </div>
        `;
        
        // 2. Insert or update the dropdown
        let dropdownContainer = userDataDiv.querySelector('.user-dropdown');
        if (!dropdownContainer) {
            userDataDiv.insertAdjacentHTML('beforeend', dropdownHTML);
        }

        // 3. Attach Click Event Listener to toggle the dropdown
        const userIconBtn = document.getElementById('user-icon-btn');
        const dropdownContent = document.getElementById('user-menu-dropdown');
        
        if (userIconBtn && dropdownContent) {
            userIconBtn.addEventListener('click', (e) => {
                e.stopPropagation(); 
                dropdownContent.classList.toggle('show');
            });

            // 4. Close the dropdown if the user clicks anywhere else on the document
            document.addEventListener('click', (e) => {
                if (dropdownContent.classList.contains('show') && !userIconBtn.contains(e.target)) {
                    dropdownContent.classList.remove('show');
                }
            });
        }

        // 5. Attach Logout Event Listener
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('loggedInUser'); 
                alert("You have been successfully logged out!");
                // Redirect to signup.html upon logout
                window.location.href = 'index.html';
            });
        }

    } else {
        // If no user is logged in: Ensure signup is visible and dropdown is removed
        if (signupLink) {
            signupLink.style.display = 'block';
        }
        const existingDropdown = userDataDiv.querySelector('.user-dropdown');
        if (existingDropdown) {
            existingDropdown.remove();
        }
    }
}


// -------------------------------------------------------------
// --- Functionality for Signup Page (signup.html) ---
// -------------------------------------------------------------
function handleSignup() {
    const signupForm = document.querySelector('.signup-form');
    
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault(); 

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (password !== confirmPassword) {
                alert("Error: Password and Confirm Password do not match!");
                return;
            }

            let users = JSON.parse(localStorage.getItem('users')) || [];

            const userExists = users.some(user => user.email === email);
            if (userExists) {
                alert("Error: An account with this email already exists. Please log in.");
                return;
            }

            const newUser = { name, email, password }; 
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            localStorage.setItem('loggedInUser', JSON.stringify(newUser));

            alert("Signup Successful! Welcome to YumzyBox!");
            window.location.href = 'index.html'; 
        });
    }
}

// -------------------------------------------------------------
// --- Functionality for Login Page (login.html) ---
// -------------------------------------------------------------
function handleLogin() {
    const loginForm = document.querySelector('.signup-form'); 
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault(); 

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            const users = JSON.parse(localStorage.getItem('users')) || [];

            const foundUser = users.find(user => user.email === email && user.password === password);

            if (foundUser) {
                localStorage.setItem('loggedInUser', JSON.stringify(foundUser));
                alert(`Welcome back, ${foundUser.name}! You are now logged in.`);
                window.location.href = 'index.html'; 
            } else {
                alert("Login Failed: Invalid email or password.");
            }
        });
    }
}

// -------------------------------------------------------------
// --- Main Initialization Function ---
// -------------------------------------------------------------
function initializeApp() {
    updateNavbarUI();
    
    const pagePath = window.location.pathname;

    if (pagePath.includes('signup.html')) {
        handleSignup();
    } else if (pagePath.includes('login.html')) {
        handleLogin();
    }
}

window.addEventListener('load', initializeApp);