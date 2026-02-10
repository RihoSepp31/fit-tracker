// auth.js - Authentication UI and Logic

// Show auth screen
function showAuthScreen() {
    const authScreen = document.getElementById('authScreen');
    const dashboardScreen = document.getElementById('dashboardScreen');
    const onboardingScreen = document.getElementById('onboardingScreen');
    
    if (authScreen) authScreen.classList.add('active');
    if (dashboardScreen) dashboardScreen.classList.remove('active');
    if (onboardingScreen) onboardingScreen.classList.remove('active');
}

// Show dashboard
function showDashboard() {
    const authScreen = document.getElementById('authScreen');
    const dashboardScreen = document.getElementById('dashboardScreen');
    
    if (authScreen) authScreen.classList.remove('active');
    if (dashboardScreen) dashboardScreen.classList.add('active');
    
    // Initialize dashboard if needed
    if (typeof initDashboard === 'function') {
        initDashboard();
    }
}

// Initialize auth
function initAuth() {
    // Check if Firebase is initialized
    if (!FirebaseConfig.initialize()) {
        console.error('Failed to initialize Firebase');
        alert('Viga: Firebase ei käivitunud. Kontrolli internetiühendust.');
        return;
    }

    // Setup auth state observer
    FirebaseConfig.onAuthStateChanged(async (user) => {
        if (user) {
            console.log('✅ User logged in:', user.email);
            
            // Check if user has completed onboarding
            const profile = await FirebaseStorage.getUserProfile();
            
            if (profile && profile.completedAt) {
                // User has profile, show dashboard
                showDashboard();
            } else {
                // User needs onboarding
                showOnboardingScreen();
            }
        } else {
            console.log('❌ No user logged in');
            showAuthScreen();
        }
    });

    // Setup login form
    setupLoginForm();
    setupRegisterForm();
}

// Setup login form
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const errorDiv = document.getElementById('loginError');
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        
        // Show loading
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sisselogimine...';
        errorDiv.textContent = '';
        
        const result = await FirebaseConfig.signInWithEmail(email, password);
        
        if (result.success) {
            console.log('✅ Login successful');
            // Auth state observer will handle navigation
        } else {
            console.error('❌ Login failed:', result.error);
            errorDiv.textContent = getErrorMessage(result.error);
            submitBtn.disabled = false;
            submitBtn.textContent = '🔓 Logi sisse';
        }
    });
}

// Setup register form
function setupRegisterForm() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const errorDiv = document.getElementById('registerError');
        const submitBtn = registerForm.querySelector('button[type="submit"]');
        
        // Validate passwords match
        if (password !== confirmPassword) {
            errorDiv.textContent = 'Paroolid ei ühti!';
            return;
        }
        
        if (password.length < 6) {
            errorDiv.textContent = 'Parool peab olema vähemalt 6 tähemärki!';
            return;
        }
        
        // Show loading
        submitBtn.disabled = true;
        submitBtn.textContent = 'Registreerimine...';
        errorDiv.textContent = '';
        
        const result = await FirebaseConfig.registerWithEmail(email, password);
        
        if (result.success) {
            console.log('✅ Registration successful');
            // Auth state observer will handle navigation to onboarding
        } else {
            console.error('❌ Registration failed:', result.error);
            errorDiv.textContent = getErrorMessage(result.error);
            submitBtn.disabled = false;
            submitBtn.textContent = '📝 Registreeri';
        }
    });
}

// Google sign in
async function signInWithGoogle() {
    const result = await FirebaseConfig.signInWithGoogle();
    
    if (result.success) {
        console.log('✅ Google sign-in successful');
        // Auth state observer will handle navigation
    } else {
        console.error('❌ Google sign-in failed:', result.error);
        alert('Google sisselogimine ebaõnnestus: ' + getErrorMessage(result.error));
    }
}

// Sign out
async function handleSignOut() {
    if (confirm('Kas oled kindel, et tahad välja logida?')) {
        const result = await FirebaseConfig.signOut();
        
        if (result.success) {
            console.log('✅ Signed out successfully');
            showAuthScreen();
        } else {
            console.error('❌ Sign out failed:', result.error);
            alert('Väljalogimine ebaõnnestus: ' + result.error);
        }
    }
}

// Toggle between login and register
function toggleAuthMode() {
    const loginSection = document.getElementById('loginSection');
    const registerSection = document.getElementById('registerSection');
    
    if (loginSection && registerSection) {
        loginSection.classList.toggle('hidden');
        registerSection.classList.toggle('hidden');
    }
}

// Get user-friendly error message
function getErrorMessage(error) {
    const errorMessages = {
        'auth/invalid-email': 'Vale e-posti aadress',
        'auth/user-disabled': 'See konto on blokeeritud',
        'auth/user-not-found': 'Kasutajat ei leitud',
        'auth/wrong-password': 'Vale parool',
        'auth/email-already-in-use': 'See e-post on juba kasutusel',
        'auth/weak-password': 'Parool on liiga nõrk',
        'auth/network-request-failed': 'Võrguühenduse viga. Kontrolli internetti.',
        'auth/too-many-requests': 'Liiga palju katseid. Proovi hiljem uuesti.',
        'auth/popup-closed-by-user': 'Aken suleti',
    };
    
    // Extract error code if it's a full error message
    const errorCode = error.includes('/') ? error.split('/').pop().split(')')[0] : error;
    
    return errorMessages[`auth/${errorCode}`] || errorMessages[error] || 'Tundmatu viga. Proovi uuesti.';
}

// Show onboarding screen for new users
function showOnboardingScreen() {
    const authScreen = document.getElementById('authScreen');
    const onboardingScreen = document.getElementById('onboardingScreen');
    const dashboardScreen = document.getElementById('dashboardScreen');
    
    if (authScreen) authScreen.classList.remove('active');
    if (onboardingScreen) onboardingScreen.classList.add('active');
    if (dashboardScreen) dashboardScreen.classList.remove('active');
}

// Make functions globally available
window.initAuth = initAuth;
window.signInWithGoogle = signInWithGoogle;
window.handleSignOut = handleSignOut;
window.toggleAuthMode = toggleAuthMode;
window.showAuthScreen = showAuthScreen;
window.showDashboard = showDashboard;

// Initialize auth when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Give Firebase SDK time to load
    setTimeout(() => {
        initAuth();
    }, 500);
});