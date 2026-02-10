// app.js - Main application controller

// Initialize app
function initApp() {
    console.log('🚀 FitForge initializing...');
    
    // Check if user has completed onboarding
    const hasCompleted = Storage.hasCompletedOnboarding();
    
    if (hasCompleted) {
        showDashboard();
    } else {
        showOnboarding();
    }
}

// Show onboarding screen
function showOnboarding() {
    console.log('📋 Showing onboarding...');
    hideAllScreens();
    const onboardingScreen = document.getElementById('onboardingScreen');
    if (onboardingScreen) {
        onboardingScreen.classList.add('active');
    }
}

// Show dashboard screen
function showDashboard() {
    console.log('📊 Showing dashboard...');
    hideAllScreens();
    const dashboardScreen = document.getElementById('dashboardScreen');
    if (dashboardScreen) {
        dashboardScreen.classList.add('active');
        // Initialize dashboard after it's visible
        setTimeout(() => {
            initDashboard();
        }, 100);
    }
}

// Hide all screens
function hideAllScreens() {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
}

// Logout / Reset function (for testing)
function logout() {
    if (confirm('Kas oled kindel, et soovid välja logida? Kõik andmed kustutatakse!')) {
        Storage.clearAllData();
        location.reload();
    }
}

// Export data
function exportUserData() {
    const data = Storage.exportData();
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fitforge-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showNotification('✅ Andmed eksporditud!', 'success');
}

// Import data
function importUserData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                if (Storage.importData(data)) {
                    showNotification('✅ Andmed imporditud!', 'success');
                    setTimeout(() => location.reload(), 1500);
                } else {
                    showNotification('❌ Viga importimisel', 'error');
                }
            } catch (error) {
                console.error('Import error:', error);
                showNotification('❌ Vale faili formaat', 'error');
            }
        };
        reader.readAsText(file);
    };
    input.click();
}

// Settings menu (can be expanded)
function showSettings() {
    const settingsHTML = `
        <div style="padding: 20px;">
            <h2 style="color: var(--primary); margin-bottom: 20px;">⚙️ Seaded</h2>
            <button class="btn" onclick="exportUserData()" style="margin: 10px 0; width: 100%;">
                💾 Ekspordi Andmed
            </button>
            <button class="btn btn-secondary" onclick="importUserData()" style="margin: 10px 0; width: 100%;">
                📥 Impordi Andmed
            </button>
            <button class="btn btn-secondary" onclick="viewProfile()" style="margin: 10px 0; width: 100%;">
                👤 Vaata Profiili
            </button>
            <button class="btn btn-secondary" onclick="logout()" style="margin: 10px 0; width: 100%; background: rgba(255, 68, 68, 0.2); border-color: #ff4444; color: #ff4444;">
                🚪 Logi Välja & Kustuta Andmed
            </button>
        </div>
    `;
    
    showModal('settingsModal', settingsHTML);
}

// View profile
function viewProfile() {
    const user = Storage.getUserProfile();
    if (!user) return;

    const profileHTML = `
        <div style="padding: 20px;">
            <h2 style="color: var(--primary); margin-bottom: 20px;">👤 Sinu Profiil</h2>
            <div style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px; margin-bottom: 10px;">
                <strong>Nimi:</strong> ${user.name}<br>
                <strong>Vanus:</strong> ${user.age} aastat<br>
                <strong>Pikkus:</strong> ${user.height} cm<br>
                <strong>Alg kaal:</strong> ${user.weight} kg<br>
                <strong>Eesmärk:</strong> ${getGoalName(user.goal)}
            </div>
            <div style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px;">
                <strong style="color: var(--primary);">Päevane Toitumisplaan:</strong><br>
                <strong>Kaloriid:</strong> ${user.dailyCalories} kcal<br>
                <strong>Valgud:</strong> ${user.macros.protein}g<br>
                <strong>Süsivesikud:</strong> ${user.macros.carbs}g<br>
                <strong>Rasvad:</strong> ${user.macros.fats}g
            </div>
        </div>
    `;
    
    showModal('profileModal', profileHTML);
}

// Get goal name helper
function getGoalName(goal) {
    const goals = {
        'loss': 'Kaalulangus',
        'gain': 'Lihasmassi juurde',
        'recomp': 'Recomposition',
        'maintain': 'Säilitamine'
    };
    return goals[goal] || goal;
}

// Generic modal show function
function showModal(modalId, content) {
    // Remove existing modal if present
    const existingModal = document.getElementById(modalId);
    if (existingModal) existingModal.remove();

    // Create modal
    const modal = document.createElement('div');
    modal.id = modalId;
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <button class="close-btn" onclick="document.getElementById('${modalId}').remove()">&times;</button>
            </div>
            ${content}
        </div>
    `;

    document.body.appendChild(modal);

    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Add settings button to header (after dashboard loads)
function addSettingsButton() {
    const header = document.querySelector('header');
    if (!header || document.getElementById('settingsBtn')) return;

    const settingsBtn = document.createElement('button');
    settingsBtn.id = 'settingsBtn';
    settingsBtn.className = 'btn btn-secondary';
    settingsBtn.textContent = '⚙️ Seaded';
    settingsBtn.style.cssText = 'position: absolute; top: 20px; right: 20px; padding: 8px 15px;';
    settingsBtn.onclick = showSettings;
    header.style.position = 'relative';
    header.appendChild(settingsBtn);
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt+W for weight modal
    if (e.altKey && e.key === 'w') {
        e.preventDefault();
        openModal('weightModal');
    }
    // Alt+F for food modal
    if (e.altKey && e.key === 'f') {
        e.preventDefault();
        showFoodModal();
    }
    // Esc to close modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});

// Service Worker registration (for PWA - future feature)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when service worker is ready
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('✅ Service Worker registered'))
        //     .catch(err => console.log('❌ Service Worker registration failed:', err));
    });
}

// Make functions globally available
window.logout = logout;
window.exportUserData = exportUserData;
window.importUserData = importUserData;
window.showSettings = showSettings;
window.viewProfile = viewProfile;

// Check for updates (future feature)
function checkForUpdates() {
    // This would check for app updates
    console.log('Checking for updates...');
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Add settings button after dashboard loads
setTimeout(() => {
    if (Storage.hasCompletedOnboarding()) {
        addSettingsButton();
    }
}, 1000);

// Log app info
console.log(`
╔═══════════════════════════════════╗
║         🏋️ FitForge v1.0          ║
║   Sinu Personaalne Fitness Platvorm   ║
╚═══════════════════════════════════╝

Klaviatuuri otseteed:
• Alt+W - Lisa kaalumõõtmine
• Alt+F - Lisa toit
• ESC - Sulge modal

Loodud 💪 ja ❤️ abil
`);
