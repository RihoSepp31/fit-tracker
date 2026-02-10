// firebase-storage.js - Firebase Database Service (replaces localStorage)

const FirebaseStorage = {
    // Check if user is authenticated
    isAuthenticated() {
        return FirebaseConfig.getCurrentUser() !== null;
    },

    // Get user ID
    getUserId() {
        const user = FirebaseConfig.getCurrentUser();
        return user ? user.uid : null;
    },

    // === USER PROFILE ===
    async saveUserProfile(profile) {
        if (!this.isAuthenticated()) {
            console.error('User not authenticated');
            return false;
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            await db.collection('users').doc(userId).set({
                profile: profile,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });

            console.log('✅ Profile saved to Firebase');
            return true;
        } catch (error) {
            console.error('❌ Error saving profile:', error);
            return false;
        }
    },

    async getUserProfile() {
        if (!this.isAuthenticated()) {
            return null;
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            const doc = await db.collection('users').doc(userId).get();
            
            if (doc.exists) {
                return doc.data().profile || null;
            }
            return null;
        } catch (error) {
            console.error('❌ Error getting profile:', error);
            return null;
        }
    },

    // === MEASUREMENTS ===
    async addMeasurement(measurement) {
        if (!this.isAuthenticated()) {
            return false;
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            measurement.id = Date.now();
            measurement.timestamp = new Date().toISOString();
            
            await db.collection('users').doc(userId)
                .collection('measurements')
                .doc(measurement.id.toString())
                .set(measurement);

            console.log('✅ Measurement saved to Firebase');
            return true;
        } catch (error) {
            console.error('❌ Error saving measurement:', error);
            return false;
        }
    },

    async getMeasurements() {
        if (!this.isAuthenticated()) {
            return [];
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            const snapshot = await db.collection('users').doc(userId)
                .collection('measurements')
                .orderBy('timestamp', 'asc')
                .get();

            const measurements = [];
            snapshot.forEach(doc => {
                measurements.push(doc.data());
            });

            return measurements;
        } catch (error) {
            console.error('❌ Error getting measurements:', error);
            return [];
        }
    },

    async deleteMeasurement(id) {
        if (!this.isAuthenticated()) {
            return false;
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            await db.collection('users').doc(userId)
                .collection('measurements')
                .doc(id.toString())
                .delete();

            console.log('✅ Measurement deleted from Firebase');
            return true;
        } catch (error) {
            console.error('❌ Error deleting measurement:', error);
            return false;
        }
    },

    // === FOOD LOG ===
    async addFoodEntry(food, mealType = 'snack') {
        if (!this.isAuthenticated()) {
            return false;
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            food.id = Date.now();
            food.timestamp = new Date().toISOString();
            food.date = new Date().toISOString().split('T')[0];
            food.mealType = mealType;
            
            await db.collection('users').doc(userId)
                .collection('foodLog')
                .doc(food.id.toString())
                .set(food);

            console.log('✅ Food entry saved to Firebase');
            return true;
        } catch (error) {
            console.error('❌ Error saving food entry:', error);
            return false;
        }
    },

    async getFoodLog() {
        if (!this.isAuthenticated()) {
            return [];
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            const snapshot = await db.collection('users').doc(userId)
                .collection('foodLog')
                .orderBy('timestamp', 'desc')
                .get();

            const foodLog = [];
            snapshot.forEach(doc => {
                foodLog.push(doc.data());
            });

            return foodLog;
        } catch (error) {
            console.error('❌ Error getting food log:', error);
            return [];
        }
    },

    async deleteFoodEntry(id) {
        if (!this.isAuthenticated()) {
            return false;
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            await db.collection('users').doc(userId)
                .collection('foodLog')
                .doc(id.toString())
                .delete();

            console.log('✅ Food entry deleted from Firebase');
            return true;
        } catch (error) {
            console.error('❌ Error deleting food entry:', error);
            return false;
        }
    },

    // === FAVORITES ===
    async addFavorite(food) {
        if (!this.isAuthenticated()) {
            return [];
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            const favDoc = db.collection('users').doc(userId).collection('favorites').doc(food.name);
            const doc = await favDoc.get();
            
            if (!doc.exists) {
                await favDoc.set({
                    ...food,
                    addedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            }

            return await this.getFavorites();
        } catch (error) {
            console.error('❌ Error adding favorite:', error);
            return [];
        }
    },

    async removeFavorite(foodName) {
        if (!this.isAuthenticated()) {
            return [];
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            await db.collection('users').doc(userId)
                .collection('favorites')
                .doc(foodName)
                .delete();

            return await this.getFavorites();
        } catch (error) {
            console.error('❌ Error removing favorite:', error);
            return [];
        }
    },

    async getFavorites() {
        if (!this.isAuthenticated()) {
            return [];
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            const snapshot = await db.collection('users').doc(userId)
                .collection('favorites')
                .get();

            const favorites = [];
            snapshot.forEach(doc => {
                favorites.push(doc.data());
            });

            return favorites;
        } catch (error) {
            console.error('❌ Error getting favorites:', error);
            return [];
        }
    },

    // === ACHIEVEMENTS ===
    async saveAchievements(achievements) {
        if (!this.isAuthenticated()) {
            return false;
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            await db.collection('users').doc(userId).set({
                achievements: achievements,
                achievementsUpdatedAt: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });

            return true;
        } catch (error) {
            console.error('❌ Error saving achievements:', error);
            return false;
        }
    },

    async getAchievements() {
        if (!this.isAuthenticated()) {
            return [];
        }

        try {
            const db = FirebaseConfig.getDb();
            const userId = this.getUserId();
            
            const doc = await db.collection('users').doc(userId).get();
            
            if (doc.exists && doc.data().achievements) {
                return doc.data().achievements;
            }
            return [];
        } catch (error) {
            console.error('❌ Error getting achievements:', error);
            return [];
        }
    },

    // === REAL-TIME LISTENERS ===
    // Listen to profile changes
    onProfileChange(callback) {
        if (!this.isAuthenticated()) {
            return () => {};
        }

        const db = FirebaseConfig.getDb();
        const userId = this.getUserId();
        
        return db.collection('users').doc(userId).onSnapshot(doc => {
            if (doc.exists && doc.data().profile) {
                callback(doc.data().profile);
            }
        });
    },

    // Listen to measurements changes
    onMeasurementsChange(callback) {
        if (!this.isAuthenticated()) {
            return () => {};
        }

        const db = FirebaseConfig.getDb();
        const userId = this.getUserId();
        
        return db.collection('users').doc(userId)
            .collection('measurements')
            .orderBy('timestamp', 'asc')
            .onSnapshot(snapshot => {
                const measurements = [];
                snapshot.forEach(doc => {
                    measurements.push(doc.data());
                });
                callback(measurements);
            });
    },

    // Listen to food log changes
    onFoodLogChange(callback) {
        if (!this.isAuthenticated()) {
            return () => {};
        }

        const db = FirebaseConfig.getDb();
        const userId = this.getUserId();
        
        return db.collection('users').doc(userId)
            .collection('foodLog')
            .orderBy('timestamp', 'desc')
            .onSnapshot(snapshot => {
                const foodLog = [];
                snapshot.forEach(doc => {
                    foodLog.push(doc.data());
                });
                callback(foodLog);
            });
    }
};

// Make available globally
window.FirebaseStorage = FirebaseStorage;