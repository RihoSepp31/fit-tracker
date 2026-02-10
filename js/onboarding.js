// onboarding.js - Multi-step onboarding flow

let currentStep = 1;
const totalSteps = 5;
let userData = {};

// Initialize onboarding
function initOnboarding() {
    setupGoalSelection();
    setupStepNavigation();
}

// Setup goal card selection
function setupGoalSelection() {
    const goalCards = document.querySelectorAll('.goal-card');
    const goalInput = document.getElementById('userGoal');

    goalCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selected from all
            goalCards.forEach(c => c.classList.remove('selected'));
            // Add selected to clicked
            card.classList.add('selected');
            // Set hidden input value
            goalInput.value = card.dataset.goal;
        });
    });
}

// Navigate to next step
function nextStep(stepNumber) {
    // Validate current step
    const currentForm = document.getElementById(`step${currentStep}`);
    if (!validateStep(currentStep)) {
        return;
    }

    // Save current step data
    saveStepData(currentStep);

    // Hide current step
    currentForm.classList.remove('active');
    document.querySelector(`.step-dot[data-step="${currentStep}"]`).classList.add('completed');

    // Show next step
    currentStep = stepNumber;
    const nextForm = document.getElementById(`step${currentStep}`);
    nextForm.classList.add('active');
    document.querySelector(`.step-dot[data-step="${currentStep}"]`).classList.add('active');

    // If last step, show finish button
    if (currentStep === totalSteps) {
        setupFinishButton();
    }
}

// Navigate to previous step
function prevStep(stepNumber) {
    // Hide current step
    const currentForm = document.getElementById(`step${currentStep}`);
    currentForm.classList.remove('active');
    document.querySelector(`.step-dot[data-step="${currentStep}"]`).classList.remove('active');

    // Show previous step
    currentStep = stepNumber;
    const prevForm = document.getElementById(`step${currentStep}`);
    prevForm.classList.add('active');
}

// Validate step
function validateStep(step) {
    const form = document.getElementById(`step${step}`);
    const inputs = form.querySelectorAll('input[required], select[required]');
    
    for (let input of inputs) {
        if (!input.value) {
            input.focus();
            showNotification('Palun täida kõik nõutud väljad', 'error');
            return false;
        }
    }

    // Additional validation for step 2 (goal selection)
    if (step === 2) {
        const goalInput = document.getElementById('userGoal');
        if (!goalInput.value) {
            showNotification('Palun vali oma eesmärk', 'error');
            return false;
        }
    }

    return true;
}

// Save step data
function saveStepData(step) {
    switch(step) {
        case 1:
            userData.name = document.getElementById('userName').value;
            userData.age = parseInt(document.getElementById('userAge').value);
            userData.gender = document.getElementById('userGender').value;
            userData.height = parseInt(document.getElementById('userHeight').value);
            userData.weight = parseFloat(document.getElementById('userWeight').value);
            break;
        case 2:
            userData.goal = document.getElementById('userGoal').value;
            userData.targetWeight = document.getElementById('targetWeight').value ? 
                parseFloat(document.getElementById('targetWeight').value) : null;
            break;
        case 3:
            userData.workType = document.getElementById('workType').value;
            userData.trainingFrequency = document.getElementById('trainingFrequency').value;
            userData.hasSmartScale = document.querySelector('input[name="hasSmartScale"]:checked').value === 'yes';
            break;
        case 4:
            userData.allergies = document.getElementById('allergies').value;
            const dietPreferences = [];
            document.querySelectorAll('input[name="diet"]:checked').forEach(checkbox => {
                dietPreferences.push(checkbox.value);
            });
            userData.dietPreferences = dietPreferences;
            break;
    }
}

// Setup finish button
function setupFinishButton() {
    const step5 = document.getElementById('step5');
    const reviewContent = document.getElementById('reviewContent');
    
    // Display review
    let reviewHTML = `
        <div class="review-section">
            <h3>📋 Põhiandmed</h3>
            <p><strong>Nimi:</strong> ${userData.name}</p>
            <p><strong>Vanus:</strong> ${userData.age} aastat</p>
            <p><strong>Sugu:</strong> ${userData.gender === 'male' ? 'Mees' : 'Naine'}</p>
            <p><strong>Pikkus:</strong> ${userData.height} cm</p>
            <p><strong>Kaal:</strong> ${userData.weight} kg</p>
        </div>
        <div class="review-section">
            <h3>🎯 Eesmärk</h3>
            <p><strong>Peamine eesmärk:</strong> ${getGoalName(userData.goal)}</p>
            ${userData.targetWeight ? `<p><strong>Sihtkaal:</strong> ${userData.targetWeight} kg</p>` : ''}
        </div>
        <div class="review-section">
            <h3>🏃 Elustiil</h3>
            <p><strong>Töö:</strong> ${getWorkTypeName(userData.workType)}</p>
            <p><strong>Treeningud:</strong> ${userData.trainingFrequency} korda nädalas</p>
            <p><strong>Nutikaal:</strong> ${userData.hasSmartScale ? 'Jah' : 'Ei'}</p>
        </div>
    `;

    reviewContent.innerHTML = reviewHTML;
}

// Get goal name in Estonian
function getGoalName(goal) {
    const goals = {
        'loss': 'Kaalulangus',
        'gain': 'Lihasmassi juurde',
        'recomp': 'Recomposition',
        'maintain': 'Säilitamine'
    };
    return goals[goal] || goal;
}

// Get work type name
function getWorkTypeName(workType) {
    const types = {
        'sedentary': 'Istuv töö',
        'light': 'Kerge aktiivsus',
        'moderate': 'Mõõdukas aktiivsus',
        'active': 'Aktiivne töö',
        'very-active': 'Väga aktiivne'
    };
    return types[workType] || workType;
}

// Complete onboarding
function completeOnboarding() {
    // Calculate TDEE and macros
    const calculations = calculateNutrition(userData);
    userData.tdee = calculations.tdee;
    userData.dailyCalories = calculations.dailyCalories;
    userData.macros = calculations.macros;
    userData.bmi = calculateBMI(userData.weight, userData.height);
    userData.completedAt = new Date().toISOString();

    // Save to storage
    Storage.saveUserProfile(userData);

    // Add initial measurement if user provided weight
    Storage.addMeasurement({
        weight: userData.weight,
        notes: 'Algmõõtmine (onboarding)'
    });

    // Show success message
    showNotification('Tere tulemast FitForge\'i! 🎉', 'success');

    // Redirect to dashboard after short delay
    setTimeout(() => {
        window.location.reload();
    }, 1500);
}

// Calculate BMI
function calculateBMI(weight, height) {
    const heightInMeters = height / 100;
    return Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10;
}

// Calculate TDEE and macros
function calculateNutrition(user) {
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;
    if (user.gender === 'male') {
        bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age + 5;
    } else {
        bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age - 161;
    }

    // Activity multipliers
    const activityMultipliers = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'active': 1.725,
        'very-active': 1.9
    };

    // Calculate TDEE
    const tdee = Math.round(bmr * activityMultipliers[user.workType]);

    // Adjust calories based on goal
    let dailyCalories;
    switch(user.goal) {
        case 'loss':
            dailyCalories = Math.round(tdee - 500); // 500 cal deficit
            break;
        case 'gain':
            dailyCalories = Math.round(tdee + 300); // 300 cal surplus
            break;
        case 'recomp':
            dailyCalories = tdee; // Maintenance
            break;
        case 'maintain':
            dailyCalories = tdee;
            break;
        default:
            dailyCalories = tdee;
    }

    // Calculate macros
    let proteinPerKg, carbsPercent, fatsPercent;

    switch(user.goal) {
        case 'loss':
            proteinPerKg = 2.2; // High protein for muscle preservation
            fatsPercent = 0.25; // 25% of calories
            carbsPercent = 0.45; // Rest goes to carbs (after protein)
            break;
        case 'gain':
            proteinPerKg = 2.0;
            fatsPercent = 0.25;
            carbsPercent = 0.50;
            break;
        case 'recomp':
            proteinPerKg = 2.0;
            fatsPercent = 0.25;
            carbsPercent = 0.45;
            break;
        case 'maintain':
            proteinPerKg = 1.8;
            fatsPercent = 0.30;
            carbsPercent = 0.45;
            break;
        default:
            proteinPerKg = 2.0;
            fatsPercent = 0.25;
            carbsPercent = 0.45;
    }

    const protein = Math.round(user.weight * proteinPerKg);
    const proteinCals = protein * 4;
    
    const fats = Math.round((dailyCalories * fatsPercent) / 9);
    const fatsCals = fats * 9;
    
    const carbsCals = dailyCalories - proteinCals - fatsCals;
    const carbs = Math.round(carbsCals / 4);

    return {
        bmr: Math.round(bmr),
        tdee: tdee,
        dailyCalories: dailyCalories,
        macros: {
            protein: protein,
            carbs: carbs,
            fats: fats
        }
    };
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'error' ? '#ff4444' : type === 'success' ? '#00ff88' : '#00ffaa'};
        color: ${type === 'error' ? 'white' : '#0a0e27'};
        border-radius: 8px;
        font-weight: bold;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Setup step navigation
function setupStepNavigation() {
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        .review-section {
            background: rgba(255, 255, 255, 0.05);
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 15px;
            border: 1px solid rgba(0, 255, 170, 0.2);
        }
        .review-section h3 {
            color: var(--primary);
            margin-bottom: 10px;
        }
        .review-section p {
            margin: 5px 0;
            color: var(--text);
        }
    `;
    document.head.appendChild(style);
}

// Make functions globally available
window.nextStep = nextStep;
window.prevStep = prevStep;
window.completeOnboarding = completeOnboarding;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('onboardingScreen')) {
        initOnboarding();
    }
});
