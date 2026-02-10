// food-tracker.js - Food logging functionality

// Initialize food tracker
function initFoodTracker() {
    setupFoodModal();
    setupFoodInputMethods();
    setupFoodSearch();
    updateFoodDisplay();
}

// Setup food modal
function setupFoodModal() {
    // Manual food form submission
    const manualForm = document.getElementById('manualFoodForm');
    if (manualForm) {
        manualForm.addEventListener('submit', (e) => {
            e.preventDefault();
            addManualFood();
        });
    }

    // Food search input
    const searchInput = document.getElementById('foodSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            performFoodSearch(e.target.value);
        });
    }
}

// Setup food input method switching
function setupFoodInputMethods() {
    const methodBtns = document.querySelectorAll('.method-btn');
    const foodMethods = document.querySelectorAll('.food-method');

    methodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const method = btn.dataset.method;
            
            // Update buttons
            methodBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update methods
            foodMethods.forEach(m => m.classList.remove('active'));
            document.getElementById(`${method}Input`).classList.add('active');
        });
    });
}

// Setup food search
function setupFoodSearch() {
    const searchInput = document.getElementById('foodSearch');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                performFoodSearch(e.target.value);
            }, 300);
        });
    }
}

// Perform food search in Estonian database
function performFoodSearch(query) {
    const resultsContainer = document.getElementById('foodSearchResults');
    if (!resultsContainer) return;

    if (!query || query.length < 2) {
        resultsContainer.innerHTML = '<p style="color: #888; text-align: center; padding: 20px;">Sisesta vähemalt 2 tähte otsinguks...</p>';
        return;
    }

    const results = searchEstonianFoods(query);

    if (results.length === 0) {
        resultsContainer.innerHTML = '<p style="color: #888; text-align: center; padding: 20px;">Tulemusi ei leitud. Proovi AI sisestust või käsitsi lisamist.</p>';
        return;
    }

    let html = '';
    results.forEach(food => {
        html += `
            <div class="food-result-item" onclick="selectFoodFromDatabase('${food.name}')">
                <div class="food-result-name">${food.name}</div>
                <div class="food-result-macros">
                    ${food.calories} kcal • P: ${food.protein}g • S: ${food.carbs}g • R: ${food.fats}g
                    <small style="display: block; margin-top: 3px; color: #666;">(per 100g)</small>
                </div>
            </div>
        `;
    });

    resultsContainer.innerHTML = html;
}

// Select food from database
function selectFoodFromDatabase(foodName) {
    const food = getFoodByName(foodName);
    if (!food) return;

    // Ask for portion size
    const grams = prompt(`Kui palju grammi "${foodName}"?`, '100');
    if (!grams || isNaN(grams)) return;

    const portion = calculatePortion(food, parseFloat(grams));
    
    // Add to food log
    Storage.addFoodEntry({
        name: `${portion.grams}g ${food.name}`,
        calories: portion.calories,
        protein: portion.protein,
        carbs: portion.carbs,
        fats: portion.fats,
        source: 'database'
    });

    closeModal('foodModal');
    updateFoodDisplay();
    showNotification(`✅ Lisatud: ${portion.grams}g ${food.name}`, 'success');
}

// AI food parsing (simplified version - will be enhanced)
async function parseFood() {
    const description = document.getElementById('foodDescription').value;
    if (!description) {
        showNotification('Palun kirjelda toitu', 'error');
        return;
    }

    const parsedResult = document.getElementById('parsedResult');
    parsedResult.innerHTML = '<div class="loading"></div><p style="text-align: center; margin-top: 10px;">Analüüsin...</p>';
    parsedResult.classList.remove('hidden');

    try {
        // Simple parsing logic (can be enhanced with actual AI API)
        const parsed = await simpleFoodParser(description);
        
        if (parsed.length === 0) {
            parsedResult.innerHTML = `
                <p style="color: #ff4444;">❌ Ei suutnud tuvastada toitu. Proovi:</p>
                <ul style="margin-top: 10px; color: #888;">
                    <li>Lisa kogused (nt: "200g kanarindu")</li>
                    <li>Kasuta lihtsaid nimetusi</li>
                    <li>Või kasuta andmebaasi otsingut</li>
                </ul>
            `;
            return;
        }

        // Display parsed foods
        let html = '<h3>🤖 Tuvastatud toidud:</h3>';
        parsed.forEach((item, index) => {
            html += `
                <div style="background: rgba(255,255,255,0.05); padding: 15px; border-radius: 8px; margin: 10px 0;">
                    <strong>${item.name}</strong> (${item.grams}g)<br>
                    <small style="color: #888;">
                        ${item.calories} kcal • P: ${item.protein}g • S: ${item.carbs}g • R: ${item.fats}g
                    </small>
                </div>
            `;
        });
        
        html += `<button class="btn btn-primary" onclick="confirmParsedFoods(${JSON.stringify(parsed).replace(/"/g, '&quot;')})">✅ Lisa kõik</button>`;
        parsedResult.innerHTML = html;

    } catch (error) {
        parsedResult.innerHTML = '<p style="color: #ff4444;">❌ Viga parsmisel. Palun proovi uuesti.</p>';
        console.error('Parsing error:', error);
    }
}

// Simple food parser (can be replaced with AI API)
async function simpleFoodParser(description) {
    const parsed = [];
    const lowerDesc = description.toLowerCase();

    // Extract numbers (weights)
    const weightMatches = description.match(/(\d+)\s*g/gi);
    
    // Search for known foods in description
    ESTONIAN_FOODS.forEach(food => {
        const foodName = food.name.toLowerCase();
        if (lowerDesc.includes(foodName)) {
            // Try to find associated weight
            let grams = 100; // default
            
            // Try to find number before or after food name
            const foodIndex = lowerDesc.indexOf(foodName);
            const beforeText = description.substring(Math.max(0, foodIndex - 20), foodIndex);
            const afterText = description.substring(foodIndex, Math.min(description.length, foodIndex + 30));
            
            const weightMatch = (beforeText + afterText).match(/(\d+)\s*g/i);
            if (weightMatch) {
                grams = parseInt(weightMatch[1]);
            }

            const portion = calculatePortion(food, grams);
            parsed.push(portion);
        }
    });

    return parsed;
}

// Confirm and add parsed foods
function confirmParsedFoods(foods) {
    const mealType = document.getElementById('mealTypeAI').value;
    
    foods.forEach(food => {
        Storage.addFoodEntry({
            name: food.name,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fats: food.fats,
            source: 'ai'
        }, mealType);
    });

    closeModal('foodModal');
    updateFoodDisplay();
    updateMacroPieChart();
    updateWeeklyCaloriesChart();
    showNotification(`✅ Lisatud ${foods.length} toitu`, 'success');
    
    // Clear form
    document.getElementById('foodDescription').value = '';
    document.getElementById('parsedResult').classList.add('hidden');
}

// Add manual food
function addManualFood() {
    const name = document.getElementById('manualFoodName').value;
    const calories = parseInt(document.getElementById('manualCalories').value);
    const protein = parseFloat(document.getElementById('manualProtein').value) || 0;
    const carbs = parseFloat(document.getElementById('manualCarbs').value) || 0;
    const fats = parseFloat(document.getElementById('manualFats').value) || 0;
    const mealType = document.getElementById('mealTypeManual').value;

    Storage.addFoodEntry({
        name: name,
        calories: calories,
        protein: protein,
        carbs: carbs,
        fats: fats,
        source: 'manual'
    }, mealType);

    closeModal('foodModal');
    updateFoodDisplay();
    updateMacroPieChart();
    updateWeeklyCaloriesChart();
    showNotification(`✅ Lisatud: ${name}`, 'success');
    
    // Clear form
    document.getElementById('manualFoodForm').reset();
}

// Update food display on dashboard
function updateFoodDisplay() {
    const todaysFood = Storage.getTodaysFoodLog();
    const foodList = document.getElementById('todayFoodList');
    
    if (!foodList) return;

    if (todaysFood.length === 0) {
        foodList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🍽️</div>
                <p>Pole veel midagi lisatud</p>
                <button class="btn btn-sm" onclick="showFoodModal()">Lisa esimene toit</button>
            </div>
        `;
        return;
    }

    let html = '';
    todaysFood.forEach(food => {
        html += `
            <div class="food-item">
                <div class="food-item-info">
                    <div class="food-item-name">${food.name}</div>
                    <div class="food-item-macros">
                        ${food.calories} kcal • P: ${food.protein}g • S: ${food.carbs}g • R: ${food.fats}g
                    </div>
                </div>
                <button class="food-item-delete" onclick="deleteFood(${food.id})">🗑️</button>
            </div>
        `;
    });

    foodList.innerHTML = html;

    // Update macro progress bars
    updateMacroProgress();
}

// Delete food entry
function deleteFood(id) {
    if (confirm('Kas oled kindel, et soovid selle toidu kustutada?')) {
        Storage.deleteFoodEntry(id);
        updateFoodDisplay();
        showNotification('Toit kustutatud', 'info');
    }
}

// Update macro progress bars
function updateMacroProgress() {
    const user = Storage.getUserProfile();
    if (!user) return;

    const nutrition = Storage.getTodaysNutrition();
    const targets = user.macros;

    // Update protein
    updateMacroBar('protein', nutrition.protein, targets.protein);
    
    // Update carbs
    updateMacroBar('carbs', nutrition.carbs, targets.carbs);
    
    // Update fats
    updateMacroBar('fats', nutrition.fats, targets.fats);

    // Update calories
    const caloriesElement = document.getElementById('caloriesCurrent');
    const caloriesTarget = document.getElementById('caloriesTarget');
    if (caloriesElement) caloriesElement.textContent = Math.round(nutrition.calories);
    if (caloriesTarget) caloriesTarget.textContent = user.dailyCalories;
}

// Update individual macro bar
function updateMacroBar(macro, current, target) {
    const currentElement = document.getElementById(`${macro}Current`);
    const targetElement = document.getElementById(`${macro}Target`);
    const fillElement = document.querySelector(`.${macro}-fill`);

    if (!currentElement || !targetElement || !fillElement) return;

    currentElement.textContent = Math.round(current);
    targetElement.textContent = target;

    const percentage = Math.min((current / target) * 100, 100);
    fillElement.style.width = `${percentage}%`;
}

// Show food modal
function showFoodModal() {
    const modal = document.getElementById('foodModal');
    if (modal) {
        modal.classList.add('active');
        // Focus on AI input by default
        setTimeout(() => {
            document.getElementById('foodDescription')?.focus();
        }, 100);
    }
}

// Make functions globally available
window.parseFood = parseFood;
window.selectFoodFromDatabase = selectFoodFromDatabase;
window.confirmParsedFoods = confirmParsedFoods;
window.deleteFood = deleteFood;
window.showFoodModal = showFoodModal;
window.updateFoodDisplay = updateFoodDisplay;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('dashboardScreen')) {
        initFoodTracker();
    }
});