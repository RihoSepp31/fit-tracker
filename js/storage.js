// storage.js - LocalStorage management for FitForge

const Storage = {
    // Keys
    keys: {
        USER_PROFILE: 'fitforge_user_profile',
        MEASUREMENTS: 'fitforge_measurements',
        FOOD_LOG: 'fitforge_food_log',
        ACHIEVEMENTS: 'fitforge_achievements',
        SETTINGS: 'fitforge_settings'
    },

    // Save user profile
    saveUserProfile(profile) {
        try {
            localStorage.setItem(this.keys.USER_PROFILE, JSON.stringify(profile));
            return true;
        } catch (error) {
            console.error('Error saving user profile:', error);
            return false;
        }
    },

    // Get user profile
    getUserProfile() {
        try {
            const data = localStorage.getItem(this.keys.USER_PROFILE);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error getting user profile:', error);
            return null;
        }
    },

    // Check if user has completed onboarding
    hasCompletedOnboarding() {
        return this.getUserProfile() !== null;
    },

    // Save measurement
    addMeasurement(measurement) {
        try {
            const measurements = this.getMeasurements();
            measurement.id = Date.now();
            measurement.timestamp = new Date().toISOString();
            measurements.push(measurement);
            localStorage.setItem(this.keys.MEASUREMENTS, JSON.stringify(measurements));
            return true;
        } catch (error) {
            console.error('Error saving measurement:', error);
            return false;
        }
    },

    // Get all measurements
    getMeasurements() {
        try {
            const data = localStorage.getItem(this.keys.MEASUREMENTS);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error getting measurements:', error);
            return [];
        }
    },

    // Get latest measurement
    getLatestMeasurement() {
        const measurements = this.getMeasurements();
        return measurements.length > 0 ? measurements[measurements.length - 1] : null;
    },

    // Get measurements for date range
    getMeasurementsInRange(startDate, endDate) {
        const measurements = this.getMeasurements();
        return measurements.filter(m => {
            const date = new Date(m.timestamp);
            return date >= startDate && date <= endDate;
        });
    },

    // Add food entry with meal type
    addFoodEntry(food, mealType = 'snack') {
        try {
            const foodLog = this.getFoodLog();
            food.id = Date.now();
            food.timestamp = new Date().toISOString();
            food.date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
            food.mealType = mealType; // NEW: breakfast, lunch, dinner, snack
            foodLog.push(food);
            localStorage.setItem(this.keys.FOOD_LOG, JSON.stringify(foodLog));
            return true;
        } catch (error) {
            console.error('Error saving food entry:', error);
            return false;
        }
    },

    // Get all food log
    getFoodLog() {
        try {
            const data = localStorage.getItem(this.keys.FOOD_LOG);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error getting food log:', error);
            return [];
        }
    },

    // Get food entries for today
    getTodaysFoodLog() {
        const today = new Date().toISOString().split('T')[0];
        const foodLog = this.getFoodLog();
        return foodLog.filter(f => f.date === today);
    },

    // Get food entries for specific date
    getFoodLogForDate(date) {
        const foodLog = this.getFoodLog();
        return foodLog.filter(f => f.date === date);
    },

    // Delete food entry
    deleteFoodEntry(id) {
        try {
            let foodLog = this.getFoodLog();
            foodLog = foodLog.filter(f => f.id !== id);
            localStorage.setItem(this.keys.FOOD_LOG, JSON.stringify(foodLog));
            return true;
        } catch (error) {
            console.error('Error deleting food entry:', error);
            return false;
        }
    },

    // Calculate today's nutrition totals
    getTodaysNutrition() {
        const todaysFood = this.getTodaysFoodLog();
        return todaysFood.reduce((totals, food) => {
            totals.calories += food.calories || 0;
            totals.protein += food.protein || 0;
            totals.carbs += food.carbs || 0;
            totals.fats += food.fats || 0;
            return totals;
        }, { calories: 0, protein: 0, carbs: 0, fats: 0 });
    },

    // === NEW: MEAL TYPE FUNCTIONS ===
    getTodaysFoodGrouped() {
        const today = this.getTodaysFoodLog();
        return {
            breakfast: today.filter(f => f.mealType === 'breakfast'),
            lunch: today.filter(f => f.mealType === 'lunch'),
            dinner: today.filter(f => f.mealType === 'dinner'),
            snack: today.filter(f => f.mealType === 'snack' || !f.mealType)
        };
    },

    getFoodByMealType(date, mealType) {
        const foodLog = this.getFoodLog();
        return foodLog.filter(entry => entry.date === date && entry.mealType === mealType);
    },

    // === NEW: FAVORITES ===
    addFavorite(food) {
        const favorites = this.getFavorites();
        if (!favorites.find(f => f.name === food.name)) {
            favorites.push({...food, addedAt: new Date().toISOString()});
            localStorage.setItem('fitforge_favorites', JSON.stringify(favorites));
        }
        return favorites;
    },

    removeFavorite(foodName) {
        const favorites = this.getFavorites().filter(f => f.name !== foodName);
        localStorage.setItem('fitforge_favorites', JSON.stringify(favorites));
        return favorites;
    },

    getFavorites() {
        const data = localStorage.getItem('fitforge_favorites');
        return data ? JSON.parse(data) : [];
    },

    isFavorite(foodName) {
        return this.getFavorites().some(f => f.name === foodName);
    },

    // === NEW: RECENT FOODS ===
    getRecentFoods(limit = 10) {
        const foodLog = this.getFoodLog();
        const seen = new Set();
        const recent = [];
        for (let i = foodLog.length - 1; i >= 0 && recent.length < limit; i--) {
            if (!seen.has(foodLog[i].name)) {
                seen.add(foodLog[i].name);
                recent.push(foodLog[i]);
            }
        }
        return recent;
    },

    // === NEW: STATISTICS ===
    getFoodStats(days = 7) {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        const recentFood = this.getFoodLog().filter(e => new Date(e.timestamp) >= cutoffDate);
        
        const foodCounts = {};
        recentFood.forEach(e => foodCounts[e.name] = (foodCounts[e.name] || 0) + 1);
        
        const top10 = Object.entries(foodCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10)
            .map(([name, count]) => ({ name, count }));
        
        const daysWithData = new Set(recentFood.map(f => f.date)).size;
        return {
            top10Foods: top10,
            daysTracked: daysWithData,
            totalEntries: recentFood.length,
            averages: {
                calories: Math.round(recentFood.reduce((s, f) => s + (f.calories || 0), 0) / Math.max(1, daysWithData)),
                protein: Math.round(recentFood.reduce((s, f) => s + (f.protein || 0), 0) / Math.max(1, daysWithData)),
                carbs: Math.round(recentFood.reduce((s, f) => s + (f.carbs || 0), 0) / Math.max(1, daysWithData)),
                fats: Math.round(recentFood.reduce((s, f) => s + (f.fats || 0), 0) / Math.max(1, daysWithData))
            }
        };
    },

    getWeeklyCalories() {
        const today = new Date();
        const weekData = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            const dayFood = this.getFoodLog().filter(f => f.date === dateStr);
            const calories = dayFood.reduce((s, f) => s + (f.calories || 0), 0);
            weekData.push({
                date: dateStr,
                dayName: ['P', 'E', 'T', 'K', 'N', 'R', 'L'][date.getDay()],
                calories: Math.round(calories)
            });
        }
        return weekData;
    },

    // === NEW: AI RECOMMENDATIONS ===
    getNutritionRecommendations() {
        const measurements = this.getMeasurements().filter(m => m.weight > 0);
        if (measurements.length < 2) {
            return { recommendations: [], message: "Lisa rohkem mõõtmisi!" };
        }
        
        const user = this.getUserProfile();
        if (!user) return { recommendations: [] };
        
        const latest = measurements[measurements.length - 1];
        const previous = measurements[measurements.length - 2];
        const weightChange = latest.weight - previous.weight;
        const daysBetween = Math.floor((new Date(latest.timestamp) - new Date(previous.timestamp)) / (1000 * 60 * 60 * 24));
        const weeklyChange = daysBetween > 0 ? (weightChange / daysBetween) * 7 : 0;
        
        const recentFood = this.getFoodLog().slice(-14);
        const daysWithFood = new Set(recentFood.map(f => f.date)).size;
        const avgCalories = daysWithFood > 0 ? recentFood.reduce((s, f) => s + (f.calories || 0), 0) / daysWithFood : 0;
        const avgProtein = daysWithFood > 0 ? recentFood.reduce((s, f) => s + (f.protein || 0), 0) / daysWithFood : 0;
        
        const recommendations = [];
        
        // Weight trend
        if (user.goal === 'loss') {
            if (weeklyChange < -1) {
                recommendations.push({
                    icon: "⚠️", title: "Liiga kiire langus!",
                    message: `${Math.abs(weeklyChange).toFixed(1)}kg/nädal. Sihti 0.5-1kg.`,
                    action: `Lisa +${Math.round(user.dailyCalories * 0.1)} kcal`,
                    type: "warning"
                });
            } else if (weeklyChange > 0) {
                recommendations.push({
                    icon: "❌", title: "Kaal tõuseb",
                    message: "Kontrolli kaloreid!",
                    action: `Vähenda -${Math.round(user.dailyCalories * 0.15)} kcal`,
                    type: "error"
                });
            } else if (weeklyChange < -0.3) {
                recommendations.push({
                    icon: "✅", title: "Suurepärane!",
                    message: `Optimaalne ${Math.abs(weeklyChange).toFixed(1)}kg/nädal!`,
                    type: "success"
                });
            } else {
                recommendations.push({
                    icon: "⚡", title: "Kaal stabiilne",
                    message: "Kaalulangust ei toimu.",
                    action: `Vähenda -${Math.round(user.dailyCalories * 0.1)} kcal`,
                    type: "info"
                });
            }
        } else if (user.goal === 'gain') {
            if (weeklyChange > 1) {
                recommendations.push({
                    icon: "⚠️", title: "Liiga kiire tõus",
                    message: "Võib koguda liiga palju rasva.",
                    action: `Vähenda -${Math.round(user.dailyCalories * 0.1)} kcal`,
                    type: "warning"
                });
            } else if (weeklyChange < 0.2) {
                recommendations.push({
                    icon: "⚡", title: "Tõus aeglane",
                    message: "Lisa rohkem kaloreid.",
                    action: `Lisa +${Math.round(user.dailyCalories * 0.15)} kcal`,
                    type: "info"
                });
            } else {
                recommendations.push({
                    icon: "✅", title: "Optimaalne!",
                    message: `Hea tõus ${weeklyChange.toFixed(1)}kg/nädal!`,
                    type: "success"
                });
            }
        }
        
        // Protein check
        if (avgProtein > 0 && avgProtein < user.macros.protein * 0.8) {
            recommendations.push({
                icon: "🥩", title: "Valgud madalad",
                message: `Keskmine ${Math.round(avgProtein)}g. Sihti ${user.macros.protein}g.`,
                action: `Lisa +${Math.round(user.macros.protein - avgProtein)}g valku`,
                type: "warning"
            });
        }
        
        // Body fat
        if (latest.bodyFat && previous.bodyFat) {
            const fatChange = latest.bodyFat - previous.bodyFat;
            if (fatChange < -1) {
                recommendations.push({
                    icon: "🔥", title: "Rasv langeb!",
                    message: `${Math.abs(fatChange).toFixed(1)}% vähem!`,
                    type: "success"
                });
            }
        }
        
        return { weeklyChange, avgCalories: Math.round(avgCalories), avgProtein: Math.round(avgProtein), recommendations };
    },

    // Achievements
    saveAchievements(achievements) {
        try {
            localStorage.setItem(this.keys.ACHIEVEMENTS, JSON.stringify(achievements));
            return true;
        } catch (error) {
            console.error('Error saving achievements:', error);
            return false;
        }
    },

    getAchievements() {
        try {
            const data = localStorage.getItem(this.keys.ACHIEVEMENTS);
            return data ? JSON.parse(data) : this.getDefaultAchievements();
        } catch (error) {
            console.error('Error getting achievements:', error);
            return this.getDefaultAchievements();
        }
    },

    getDefaultAchievements() {
        return [
            { id: 'first_weigh', icon: '⚖️', title: 'Esimene Mõõtmine', description: 'Lisa oma esimene kaaluandmed', unlocked: false },
            { id: 'first_meal', icon: '🍽️', title: 'Esimene Söök', description: 'Logi oma esimene toit', unlocked: false },
            { id: 'streak_3', icon: '🔥', title: '3 Päeva Streak', description: 'Jälgi 3 päeva järjest', unlocked: false },
            { id: 'streak_7', icon: '🔥', title: '7 Päeva Streak', description: 'Jälgi 7 päeva järjest', unlocked: false },
            { id: 'streak_30', icon: '🎯', title: '30 Päeva Streak', description: 'Jälgi 30 päeva järjest', unlocked: false },
            { id: 'weight_loss_1kg', icon: '📉', title: 'Esimene Kilogramm', description: 'Kaota 1kg rasva', unlocked: false },
            { id: 'muscle_gain_1kg', icon: '💪', title: 'Lihas +1kg', description: 'Lisa 1kg lihast', unlocked: false },
            { id: 'consistency_10', icon: '⭐', title: 'Järjekindel', description: 'Logi 10 mõõtmist', unlocked: false }
        ];
    },

    unlockAchievement(achievementId) {
        const achievements = this.getAchievements();
        const achievement = achievements.find(a => a.id === achievementId);
        if (achievement && !achievement.unlocked) {
            achievement.unlocked = true;
            achievement.unlockedAt = new Date().toISOString();
            this.saveAchievements(achievements);
            return achievement;
        }
        return null;
    },

    // Calculate current streak
    getCurrentStreak() {
        const measurements = this.getMeasurements();
        if (measurements.length === 0) return 0;

        let streak = 0;
        let currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);

        // Sort measurements by date descending
        const sortedMeasurements = measurements.sort((a, b) => 
            new Date(b.timestamp) - new Date(a.timestamp)
        );

        // Check if there's a measurement today or yesterday
        const latestDate = new Date(sortedMeasurements[0].timestamp);
        latestDate.setHours(0, 0, 0, 0);
        const daysDiff = Math.floor((currentDate - latestDate) / (1000 * 60 * 60 * 24));
        
        if (daysDiff > 1) return 0; // Streak broken

        // Count consecutive days
        const measuredDates = new Set();
        sortedMeasurements.forEach(m => {
            const date = new Date(m.timestamp);
            date.setHours(0, 0, 0, 0);
            measuredDates.add(date.toISOString().split('T')[0]);
        });

        let checkDate = new Date(currentDate);
        while (true) {
            const dateStr = checkDate.toISOString().split('T')[0];
            if (measuredDates.has(dateStr)) {
                streak++;
                checkDate.setDate(checkDate.getDate() - 1);
            } else {
                break;
            }
        }

        return streak;
    },

    // Check and unlock achievements
    checkAchievements() {
        const measurements = this.getMeasurements();
        const foodLog = this.getFoodLog();
        const streak = this.getCurrentStreak();
        const newUnlocks = [];

        // First weigh-in
        if (measurements.length >= 1) {
            const unlocked = this.unlockAchievement('first_weigh');
            if (unlocked) newUnlocks.push(unlocked);
        }

        // First meal
        if (foodLog.length >= 1) {
            const unlocked = this.unlockAchievement('first_meal');
            if (unlocked) newUnlocks.push(unlocked);
        }

        // Streaks
        if (streak >= 3) {
            const unlocked = this.unlockAchievement('streak_3');
            if (unlocked) newUnlocks.push(unlocked);
        }
        if (streak >= 7) {
            const unlocked = this.unlockAchievement('streak_7');
            if (unlocked) newUnlocks.push(unlocked);
        }
        if (streak >= 30) {
            const unlocked = this.unlockAchievement('streak_30');
            if (unlocked) newUnlocks.push(unlocked);
        }

        // 10 measurements
        if (measurements.length >= 10) {
            const unlocked = this.unlockAchievement('consistency_10');
            if (unlocked) newUnlocks.push(unlocked);
        }

        // Weight loss / muscle gain (simplified check)
        if (measurements.length >= 2) {
            const first = measurements[0];
            const latest = measurements[measurements.length - 1];
            
            if (first.bodyFat && latest.bodyFat) {
                const fatChange = first.bodyFat - latest.bodyFat;
                if (fatChange >= 1) {
                    const unlocked = this.unlockAchievement('weight_loss_1kg');
                    if (unlocked) newUnlocks.push(unlocked);
                }
            }

            if (first.muscle && latest.muscle) {
                const muscleChange = latest.muscle - first.muscle;
                if (muscleChange >= 1) {
                    const unlocked = this.unlockAchievement('muscle_gain_1kg');
                    if (unlocked) newUnlocks.push(unlocked);
                }
            }
        }

        return newUnlocks;
    },

    // Clear all data (for testing)
    clearAllData() {
        Object.values(this.keys).forEach(key => {
            localStorage.removeItem(key);
        });
    },

    // Export data as JSON
    exportData() {
        return {
            profile: this.getUserProfile(),
            measurements: this.getMeasurements(),
            foodLog: this.getFoodLog(),
            achievements: this.getAchievements(),
            exportedAt: new Date().toISOString()
        };
    },

    // Import data from JSON
    importData(data) {
        try {
            if (data.profile) this.saveUserProfile(data.profile);
            if (data.measurements) localStorage.setItem(this.keys.MEASUREMENTS, JSON.stringify(data.measurements));
            if (data.foodLog) localStorage.setItem(this.keys.FOOD_LOG, JSON.stringify(data.foodLog));
            if (data.achievements) this.saveAchievements(data.achievements);
            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }
};

// Make it globally available
window.Storage = Storage;