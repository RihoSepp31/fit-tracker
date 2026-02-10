// dashboard.js - Dashboard functionality

// Initialize dashboard
function initDashboard() {
    const user = Storage.getUserProfile();
    if (!user) return;

    displayUserInfo(user);
    displayLatestStats();
    displayDailyFocus();
    displayStatistics();
    displayCalendar();
    displayAchievements();
    displayStreak();
    updateMacroProgress();
    setupWeightModal();
    setupChartTabs();
    
    // NEW: Initialize new features
    updateMacroPieChart();
    updateWeeklyCaloriesChart();
    displayNutritionRecommendations();
    displayFoodStatistics();
    
    // Check for new achievements
    const newAchievements = Storage.checkAchievements();
    if (newAchievements.length > 0) {
        newAchievements.forEach(achievement => {
            setTimeout(() => {
                showAchievementUnlock(achievement);
            }, 500);
        });
    }
}

// Display user info
function displayUserInfo(user) {
    const welcomeElement = document.querySelector('.user-welcome');
    if (welcomeElement) {
        const timeOfDay = getTimeOfDay();
        welcomeElement.textContent = `${timeOfDay}, ${user.name}! 👋`;
    }

    const headerTitle = document.querySelector('header h1');
    if (headerTitle) {
        headerTitle.textContent = '💪 FitForge';
    }
}

// Get time of day greeting
function getTimeOfDay() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Tere hommikust';
    if (hour < 18) return 'Tere päevast';
    return 'Tere õhtust';
}

// Display latest stats
function displayLatestStats() {
    const allMeasurements = Storage.getMeasurements();
    
    // Filter out null/empty measurements
    const measurements = allMeasurements.filter(m => 
        m.weight !== null && m.weight !== undefined && m.weight > 0
    );
    
    const latest = measurements.length > 0 ? measurements[measurements.length - 1] : null;
    
    if (!latest) {
        // Show empty state
        document.querySelector('.stats-grid').innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-icon">⚖️</div>
                <p>Lisa oma esimene kaalumõõtmine!</p>
                <button class="btn" onclick="openModal('weightModal')">Lisa Mõõtmine</button>
            </div>
        `;
        return;
    }

    // Calculate trends
    const trends = calculateTrends(measurements);

    // Update stat cards
    updateStatCard('weight', latest.weight, trends.weight);
    updateStatCard('bodyFat', latest.bodyFat, trends.bodyFat);
    updateStatCard('muscle', latest.muscle, trends.muscle);
    updateStatCard('visceral', latest.visceralFat, trends.visceralFat);
    updateStatCard('bmi', latest.bmi, trends.bmi);
    updateStatCard('rm', latest.rm, trends.rm);
}

// Calculate trends from measurements
function calculateTrends(measurements) {
    if (measurements.length < 2) {
        return {
            weight: { change: 0, trend: 'neutral' },
            bodyFat: { change: 0, trend: 'neutral' },
            muscle: { change: 0, trend: 'neutral' },
            visceralFat: { change: 0, trend: 'neutral' },
            bmi: { change: 0, trend: 'neutral' },
            rm: { change: 0, trend: 'neutral' }
        };
    }

    const latest = measurements[measurements.length - 1];
    const previous = measurements[measurements.length - 2];

    const calculateChange = (current, prev, decreaseIsGood = false) => {
        if (!current || !prev) return { change: 0, trend: 'neutral' };
        const change = current - prev;
        let trend = 'neutral';
        if (Math.abs(change) > 0.1) {
            trend = decreaseIsGood ? 
                (change < 0 ? 'down' : 'up') :
                (change > 0 ? 'up' : 'down');
        }
        return { change: Math.round(change * 10) / 10, trend };
    };

    return {
        weight: calculateChange(latest.weight, previous.weight),
        bodyFat: calculateChange(latest.bodyFat, previous.bodyFat, true),
        muscle: calculateChange(latest.muscle, previous.muscle),
        visceralFat: calculateChange(latest.visceralFat, previous.visceralFat, true),
        bmi: calculateChange(latest.bmi, previous.bmi),
        rm: calculateChange(latest.rm, previous.rm)
    };
}

// Update stat card
function updateStatCard(type, value, trend) {
    const cards = {
        'weight': { label: 'Kaal', unit: 'kg', selector: '.stat-card:nth-child(1)' },
        'bodyFat': { label: 'Keharasva %', unit: '%', selector: '.stat-card:nth-child(2)' },
        'muscle': { label: 'Lihasmassi %', unit: '%', selector: '.stat-card:nth-child(3)' },
        'visceral': { label: 'Vistseral Rasv', unit: '', selector: '.stat-card:nth-child(4)' },
        'bmi': { label: 'BMI', unit: '', selector: '.stat-card:nth-child(5)' },
        'rm': { label: 'RM kcal', unit: ' kcal', selector: '.stat-card:nth-child(6)' }
    };

    const card = cards[type];
    if (!card) return;

    const element = document.querySelector(card.selector);
    if (!element) return;

    const valueElement = element.querySelector('.stat-value');
    const trendElement = element.querySelector('.stat-trend');

    if (valueElement && value !== undefined && value !== null) {
        valueElement.textContent = `${value}${card.unit}`;
    }

    if (trendElement && trend) {
        const arrow = trend.trend === 'up' ? '↑' : trend.trend === 'down' ? '↓' : '→';
        const sign = trend.change > 0 ? '+' : '';
        trendElement.className = `stat-trend trend-${trend.trend}`;
        trendElement.innerHTML = `
            <span>${arrow}</span>
            <span>${sign}${trend.change}${card.unit} viimasest</span>
        `;
    }
}

// Display daily focus
function displayDailyFocus() {
    const user = Storage.getUserProfile();
    if (!user) return;

    const focuses = [
        { emoji: '💧', text: 'Joo vähemalt 2.5L vett täna!', quote: 'Hüdratsioon on võti parematele tulemus ` tele.' },
        { emoji: '🍗', text: `Jälgi oma valgusisalduse tarbimist - eesmärk on ${user.macros.protein}g!`, quote: 'Valk on lihasmassi alus.' },
        { emoji: '😴', text: 'Maga vähemalt 7-8 tundi täna!', quote: 'Une ajal toimub lihasmassi taastumine.' },
        { emoji: '🏋️', text: 'Täna on treeningu päev - anna endast parim!', quote: 'Iga treening viib sind eesmärgi poole.' },
        { emoji: '📸', text: 'Tee täna progress foto!', quote: 'Pildid näitavad muutusi mida kaal ei näita.' },
        { emoji: '🥗', text: 'Lisa rohkem köögivilju oma toitumisse täna!', quote: 'Köögiviljad annavad vitamiine ja kiudaineid.' },
        { emoji: '🎯', text: 'Püsi oma kalorite eesmärgi piires!', quote: 'Järjepidevus toob tulemusi.' }
    ];

    const dayOfWeek = new Date().getDay();
    const focus = focuses[dayOfWeek % focuses.length];

    const dailyFocusElement = document.querySelector('.daily-focus');
    if (dailyFocusElement) {
        dailyFocusElement.innerHTML = `
            <h3>${focus.emoji} Tänane Fookus</h3>
            <p>${focus.text}</p>
            <p class="quote">"${focus.quote}"</p>
        `;
    }
}

// Display streak
function displayStreak() {
    const streak = Storage.getCurrentStreak();
    const streakElement = document.getElementById('streakNumber');
    if (streakElement) {
        streakElement.textContent = streak;
    }
}

// Display achievements
function displayAchievements() {
    const achievements = Storage.getAchievements();
    const grid = document.getElementById('achievementsGrid');
    
    if (!grid) return;

    let html = '';
    achievements.forEach(achievement => {
        const lockedClass = achievement.unlocked ? '' : 'locked';
        html += `
            <div class="achievement ${lockedClass}" title="${achievement.description}">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-title">${achievement.title}</div>
                <div class="achievement-desc">${achievement.description}</div>
            </div>
        `;
    });

    grid.innerHTML = html;
}

// Show achievement unlock notification
function showAchievementUnlock(achievement) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.8);
        background: linear-gradient(135deg, #00ffaa, #00d4ff);
        color: #0a0e27;
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        z-index: 10001;
        box-shadow: 0 20px 60px rgba(0, 255, 170, 0.5);
        animation: achievementPop 0.5s ease forwards;
    `;

    notification.innerHTML = `
        <div style="font-size: 4em; margin-bottom: 10px;">${achievement.icon}</div>
        <h2 style="margin-bottom: 10px;">Saavutus Avatud!</h2>
        <h3 style="margin-bottom: 5px;">${achievement.title}</h3>
        <p>${achievement.description}</p>
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes achievementPop {
            0% {
                transform: translate(-50%, -50%) scale(0.8);
                opacity: 0;
            }
            50% {
                transform: translate(-50%, -50%) scale(1.1);
            }
            100% {
                transform: translate(-50%, -50%) scale(1);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'achievementPop 0.5s ease reverse';
        setTimeout(() => notification.remove(), 500);
    }, 4000);

    // Refresh achievements display
    displayAchievements();
}

// Setup weight modal
function setupWeightModal() {
    const form = document.getElementById('weightForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            saveWeight();
        });
    }
}

// Save weight measurement
function saveWeight() {
    const measurement = {
        weight: parseFloat(document.getElementById('weightInput').value),
        bodyFat: parseFloat(document.getElementById('bodyFatInput').value) || null,
        muscle: parseFloat(document.getElementById('muscleInput').value) || null,
        visceralFat: parseInt(document.getElementById('visceralFatInput').value) || null,
        bmi: parseFloat(document.getElementById('bmiInput').value) || null,
        rm: parseInt(document.getElementById('rmInput').value) || null,
        notes: document.getElementById('weightNotes').value || ''
    };

    Storage.addMeasurement(measurement);
    closeModal('weightModal');
    displayLatestStats();
    displayStatistics();
    displayCalendar();
    updateChart();
    showNotification('✅ Mõõtmine salvestatud!', 'success');
    
    // Clear form
    document.getElementById('weightForm').reset();

    // Check for achievements
    const newAchievements = Storage.checkAchievements();
    if (newAchievements.length > 0) {
        newAchievements.forEach(achievement => {
            setTimeout(() => showAchievementUnlock(achievement), 500);
        });
    }
}

// Setup chart tabs
function setupChartTabs() {
    const tabs = document.querySelectorAll('.chart-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            updateChart(tab.dataset.chart);
        });
    });

    // Setup time range tabs
    const timeTabs = document.querySelectorAll('.time-tab');
    timeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            timeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            updateChart(document.querySelector('.chart-tab.active').dataset.chart);
        });
    });

    // Load initial chart
    updateChart('weight');
}

// Chart.js instance
let progressChartInstance = null;

// Update chart with Chart.js
function updateChart(type = 'weight') {
    const canvas = document.getElementById('progressChart');
    if (!canvas) return;

    const allMeasurements = Storage.getMeasurements();
    
    // Filter out null/empty measurements
    const measurements = allMeasurements.filter(m => 
        m.weight !== null && m.weight !== undefined && m.weight > 0
    );
    
    // Get selected time range
    const activeTimeTab = document.querySelector('.time-tab.active');
    const range = activeTimeTab ? activeTimeTab.dataset.range : '30';
    
    // Filter measurements by range
    let filteredMeasurements = measurements;
    if (range !== 'all' && measurements.length > 0) {
        const days = parseInt(range);
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        filteredMeasurements = measurements.filter(m => new Date(m.timestamp) >= cutoffDate);
    }
    
    if (filteredMeasurements.length === 0) {
        // Destroy existing chart
        if (progressChartInstance) {
            progressChartInstance.destroy();
            progressChartInstance = null;
        }
        
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#888';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Lisa mõõtmisi graafiku nägemiseks', canvas.width / 2, canvas.height / 2);
        return;
    }

    // Get data based on type
    const dataPoints = filteredMeasurements.map(m => {
        switch(type) {
            case 'weight': return m.weight;
            case 'bodyfat': return m.bodyFat;
            case 'muscle': return m.muscle;
            case 'visceral': return m.visceralFat;
            case 'bmi': return m.bmi;
            case 'rm': return m.rm;
            default: return m.weight;
        }
    });
    
    // Filter out null values and corresponding labels
    const validData = [];
    const validLabels = [];
    dataPoints.forEach((value, index) => {
        if (value !== null && value !== undefined) {
            validData.push(value);
            const date = new Date(filteredMeasurements[index].timestamp);
            validLabels.push(`${date.getDate()}.${date.getMonth() + 1}`);
        }
    });

    if (validData.length === 0) {
        if (progressChartInstance) {
            progressChartInstance.destroy();
            progressChartInstance = null;
        }
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#888';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Pole andmeid selle mõõdiku jaoks', canvas.width / 2, canvas.height / 2);
        return;
    }

    // Chart labels
    const chartLabels = {
        'weight': 'Kaal (kg)',
        'bodyfat': 'Keharasv %',
        'muscle': 'Lihasmassi %',
        'visceral': 'Vistseral Rasv',
        'bmi': 'BMI',
        'rm': 'RM kcal'
    };

    // Destroy existing chart
    if (progressChartInstance) {
        progressChartInstance.destroy();
    }

    // Create new chart
    const ctx = canvas.getContext('2d');
    progressChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: validLabels,
            datasets: [{
                label: chartLabels[type] || 'Väärtus',
                data: validData,
                borderColor: '#00ffaa',
                backgroundColor: 'rgba(0, 255, 170, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#00ffaa',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#e0e0e0',
                        font: {
                            size: 14,
                            family: 'Arial'
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#00ffaa',
                    bodyColor: '#e0e0e0',
                    borderColor: '#00ffaa',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        color: '#888',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#888',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            }
        }
    });
}

// Calendar functionality
let currentCalendarDate = new Date();

function displayCalendar() {
    const calendar = document.getElementById('calendar');
    if (!calendar) return;

    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();

    // Update month display
    const monthNames = ['Jaanuar', 'Veebruar', 'Märts', 'Aprill', 'Mai', 'Juuni', 
                        'Juuli', 'August', 'September', 'Oktoober', 'November', 'Detsember'];
    document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;

    // Get measurements for this month - filter out nulls
    const allMeasurements = Storage.getMeasurements();
    const measurements = allMeasurements.filter(m => 
        m.weight !== null && m.weight !== undefined && m.weight > 0
    );
    const foodLog = Storage.getFoodLog();
    
    // Create set of dates with data
    const datesWithData = new Set();
    measurements.forEach(m => {
        const date = new Date(m.timestamp);
        datesWithData.add(date.toISOString().split('T')[0]);
    });
    foodLog.forEach(f => {
        datesWithData.add(f.date);
    });

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1; // Monday = 0

    // Build calendar
    let html = '';
    
    // Day headers
    const dayHeaders = ['E', 'T', 'K', 'N', 'R', 'L', 'P'];
    dayHeaders.forEach(day => {
        html += `<div class="calendar-day-header">${day}</div>`;
    });

    // Previous month days
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
        const day = prevMonthDays - i;
        html += `<div class="calendar-day other-month">${day}</div>`;
    }

    // Current month days
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dateStr = date.toISOString().split('T')[0];
        const isToday = date.toDateString() === today.toDateString();
        const hasData = datesWithData.has(dateStr);
        
        let classes = 'calendar-day';
        if (isToday) classes += ' today';
        if (hasData) classes += ' has-data';
        
        html += `<div class="${classes}" onclick="showDayDetails('${dateStr}')">
            <div class="calendar-day-number">${day}</div>
        </div>`;
    }

    // Next month days
    const remainingDays = 42 - (startingDayOfWeek + daysInMonth); // 6 rows * 7 days
    for (let day = 1; day <= remainingDays; day++) {
        html += `<div class="calendar-day other-month">${day}</div>`;
    }

    calendar.innerHTML = html;
}

function previousMonth() {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    displayCalendar();
}

function nextMonth() {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    displayCalendar();
}

function showDayDetails(dateStr) {
    const measurements = Storage.getMeasurements();
    const foodLog = Storage.getFoodLog();
    
    const dayMeasurements = measurements.filter(m => m.timestamp.startsWith(dateStr));
    const dayFood = foodLog.filter(f => f.date === dateStr);
    
    if (dayMeasurements.length === 0 && dayFood.length === 0) {
        showNotification('Sellel päeval pole andmeid', 'info');
        return;
    }

    const detailsDiv = document.getElementById('dayDetails');
    const date = new Date(dateStr);
    const formattedDate = `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;
    
    let html = `<h3>📅 ${formattedDate}</h3>`;
    
    if (dayMeasurements.length > 0) {
        html += `<div class="day-detail-item"><strong>⚖️ Mõõtmised:</strong><br>`;
        dayMeasurements.forEach(m => {
            html += `Kaal: ${m.weight}kg`;
            if (m.bodyFat) html += ` | Rasv: ${m.bodyFat}%`;
            if (m.muscle) html += ` | Lihas: ${m.muscle}%`;
            html += `<br>`;
        });
        html += `</div>`;
    }
    
    if (dayFood.length > 0) {
        const totalCals = dayFood.reduce((sum, f) => sum + (f.calories || 0), 0);
        const totalProtein = dayFood.reduce((sum, f) => sum + (f.protein || 0), 0);
        
        html += `<div class="day-detail-item"><strong>🍽️ Toitumine:</strong><br>`;
        html += `Kokku: ${Math.round(totalCals)} kcal | ${Math.round(totalProtein)}g valku<br>`;
        html += `Toidukord: ${dayFood.length} tk</div>`;
    }
    
    detailsDiv.innerHTML = html;
    detailsDiv.classList.remove('hidden');
}

// Display statistics and insights
function displayStatistics() {
    const statsDiv = document.getElementById('statsInsights');
    if (!statsDiv) return;

    const allMeasurements = Storage.getMeasurements();
    
    // Filter out null/empty measurements
    const measurements = allMeasurements.filter(m => 
        m.weight !== null && m.weight !== undefined && m.weight > 0
    );
    
    const foodLog = Storage.getFoodLog();
    const streak = Storage.getCurrentStreak();

    if (measurements.length === 0) {
        statsDiv.innerHTML = `
            <div class="insight-card">
                <div class="insight-label">Lisa andmeid</div>
                <div class="insight-value">--</div>
                <div class="insight-desc">Alusta oma transformatsiooni jälgimist!</div>
            </div>
        `;
        return;
    }

    let html = '';

    // Best streak
    html += `
        <div class="insight-card">
            <div class="insight-label">🔥 Parim Streak</div>
            <div class="insight-value">${streak} päeva</div>
            <div class="insight-desc">Jätka samas vaimus!</div>
        </div>
    `;

    // Total measurements
    html += `
        <div class="insight-card">
            <div class="insight-label">📊 Mõõtmisi Kokku</div>
            <div class="insight-value">${measurements.length}</div>
            <div class="insight-desc">Sinu jälgimise ajalugu</div>
        </div>
    `;

    // Average progress
    if (measurements.length >= 2) {
        const first = measurements[0];
        const latest = measurements[measurements.length - 1];
        const daysBetween = Math.floor((new Date(latest.timestamp) - new Date(first.timestamp)) / (1000 * 60 * 60 * 24));
        
        if (first.weight && latest.weight && daysBetween > 0) {
            const totalChange = latest.weight - first.weight;
            const avgPerWeek = (totalChange / daysBetween) * 7;
            
            html += `
                <div class="insight-card">
                    <div class="insight-label">📈 Keskmine Progress</div>
                    <div class="insight-value">${avgPerWeek > 0 ? '+' : ''}${avgPerWeek.toFixed(2)}kg</div>
                    <div class="insight-desc">Nädalas (keskmine)</div>
                </div>
            `;
        }

        // Body fat progress
        if (first.bodyFat && latest.bodyFat) {
            const fatChange = latest.bodyFat - first.bodyFat;
            html += `
                <div class="insight-card">
                    <div class="insight-label">🔥 Keharasva Muutus</div>
                    <div class="insight-value">${fatChange > 0 ? '+' : ''}${fatChange.toFixed(1)}%</div>
                    <div class="insight-desc">${fatChange < 0 ? 'Suurepärane progress!' : 'Jätka trenni!'}</div>
                </div>
            `;
        }
    }

    // Food tracking stats
    if (foodLog.length > 0) {
        const daysTracked = new Set(foodLog.map(f => f.date)).size;
        html += `
            <div class="insight-card">
                <div class="insight-label">🍽️ Päevi Jälgitud</div>
                <div class="insight-value">${daysTracked}</div>
                <div class="insight-desc">Toitumise jälgimine</div>
            </div>
        `;
    }

    statsDiv.innerHTML = html;
}

// Make calendar functions globally available
window.previousMonth = previousMonth;
window.nextMonth = nextMonth;
window.showDayDetails = showDayDetails;

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// === NEW: MACRO PIE CHART ===
let macroPieChart = null;

function updateMacroPieChart() {
    const nutrition = Storage.getTodaysNutrition();
    const user = Storage.getUserProfile();
    
    if (!user) return;
    
    const canvas = document.getElementById('macroPieChart');
    if (!canvas) return;
    
    if (macroPieChart) {
        macroPieChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    macroPieChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Valgud', 'Süsivesikud', 'Rasvad'],
            datasets: [{
                data: [nutrition.protein, nutrition.carbs, nutrition.fats],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(245, 158, 11, 0.8)'
                ],
                borderColor: ['#ef4444', '#3b82f6', '#f59e0b'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#e0e0e0',
                        font: { size: 12 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#10b981',
                    bodyColor: '#e0e0e0',
                    borderColor: '#10b981',
                    borderWidth: 1
                }
            }
        }
    });
}

// === NEW: WEEKLY CALORIES CHART ===
let weeklyCaloriesChart = null;

function updateWeeklyCaloriesChart() {
    const weekData = Storage.getWeeklyCalories();
    const canvas = document.getElementById('weeklyCaloriesChart');
    if (!canvas) return;
    
    if (weeklyCaloriesChart) {
        weeklyCaloriesChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    weeklyCaloriesChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: weekData.map(d => d.dayName),
            datasets: [{
                label: 'Kaloriid',
                data: weekData.map(d => d.calories),
                backgroundColor: 'rgba(16, 185, 129, 0.8)',
                borderColor: '#10b981',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#10b981',
                    bodyColor: '#e0e0e0'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#888' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                },
                x: {
                    ticks: { color: '#888' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' }
                }
            }
        }
    });
}

// === NEW: AI NUTRITION RECOMMENDATIONS ===
function displayNutritionRecommendations() {
    const recommendations = Storage.getNutritionRecommendations();
    const container = document.getElementById('nutritionRecommendations');
    
    if (!container || !recommendations || !recommendations.recommendations) return;
    
    if (recommendations.recommendations.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 20px; color: var(--text-muted);">
                <p>${recommendations.message || 'Lisa rohkem andmeid soovituste saamiseks!'}</p>
            </div>
        `;
        return;
    }
    
    let html = '<h3 style="margin-bottom: 15px; color: var(--primary);">🤖 AI Toitumissoovitused</h3>';
    
    recommendations.recommendations.forEach(rec => {
        const colorMap = {
            'success': '#10b981',
            'warning': '#f59e0b',
            'error': '#ef4444',
            'info': '#3b82f6'
        };
        
        const bgMap = {
            'success': 'rgba(16, 185, 129, 0.1)',
            'warning': 'rgba(245, 158, 11, 0.1)',
            'error': 'rgba(239, 68, 68, 0.1)',
            'info': 'rgba(59, 130, 246, 0.1)'
        };
        
        html += `
            <div style="
                background: ${bgMap[rec.type]};
                border-left: 4px solid ${colorMap[rec.type]};
                padding: var(--space-4);
                margin-bottom: var(--space-4);
                border-radius: var(--radius-md);
            ">
                <div style="display: flex; align-items: start; gap: 12px;">
                    <span style="font-size: 2em;">${rec.icon}</span>
                    <div style="flex: 1;">
                        <div style="font-weight: 700; color: ${colorMap[rec.type]}; margin-bottom: 5px; font-size: 1.1em;">
                            ${rec.title}
                        </div>
                        <div style="margin-bottom: 8px; color: var(--text);">${rec.message}</div>
                        ${rec.action ? `
                            <div style="
                                background: var(--bg-elevated);
                                padding: var(--space-3) var(--space-4);
                                border-radius: var(--radius);
                                font-size: 0.9em;
                                color: var(--primary);
                                font-weight: 600;
                                margin-top: 8px;
                            ">
                                💡 ${rec.action}
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// === NEW: FOOD STATISTICS DISPLAY ===
function displayFoodStatistics() {
    const stats = Storage.getFoodStats(7);
    const container = document.getElementById('foodStatistics');
    
    if (!container) return;
    
    let html = '<h3 style="margin-bottom: 15px;">📊 Toidu Statistika (7 päeva)</h3>';
    
    // Summary cards
    html += `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: var(--space-4); margin-bottom: var(--space-6);">
            <div class="insight-card">
                <div class="insight-label">Päevi jälgitud</div>
                <div class="insight-value">${stats.daysTracked}</div>
            </div>
            <div class="insight-card">
                <div class="insight-label">Sissekandeid</div>
                <div class="insight-value">${stats.totalEntries}</div>
            </div>
            <div class="insight-card">
                <div class="insight-label">Kesk. kaloriid</div>
                <div class="insight-value">${stats.averages.calories}</div>
            </div>
            <div class="insight-card">
                <div class="insight-label">Kesk. valgud</div>
                <div class="insight-value">${stats.averages.protein}g</div>
            </div>
        </div>
    `;
    
    // Top 10 foods
    if (stats.top10Foods.length > 0) {
        html += '<h4 style="margin-bottom: 10px;">🏆 Enim söödud</h4>';
        html += '<div style="display: flex; flex-direction: column; gap: var(--space-2);">';
        
        stats.top10Foods.forEach((food, index) => {
            html += `
                <div style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: var(--space-3);
                    background: var(--bg-elevated);
                    border-radius: var(--radius);
                    border-left: 3px solid var(--primary);
                ">
                    <span style="font-weight: 600;">
                        ${index + 1}. ${food.name}
                    </span>
                    <span style="
                        background: var(--primary);
                        color: white;
                        padding: 4px 12px;
                        border-radius: 12px;
                        font-size: 0.85em;
                        font-weight: 700;
                    ">
                        ${food.count}x
                    </span>
                </div>
            `;
        });
        
        html += '</div>';
    } else {
        html += '<p style="text-align: center; color: var(--text-muted); padding: 20px;">Pole veel andmeid</p>';
    }
    
    container.innerHTML = html;
}

// Make functions globally available
window.openModal = openModal;
window.closeModal = closeModal;
window.saveWeight = saveWeight;
window.initDashboard = initDashboard;
window.updateMacroPieChart = updateMacroPieChart;
window.updateWeeklyCaloriesChart = updateWeeklyCaloriesChart;
window.displayNutritionRecommendations = displayNutritionRecommendations;
window.displayFoodStatistics = displayFoodStatistics;

// Close modal on outside click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('dashboardScreen')) {
        initDashboard();
    }
});