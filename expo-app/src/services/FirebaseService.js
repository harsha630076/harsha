import { database } from '../../App';
import {
  ref,
  push,
  set,
  get,
  update,
  remove,
  onValue,
  off,
  serverTimestamp,
  query,
  orderByChild,
  equalTo,
  limitToLast,
} from 'firebase/database';

class FirebaseService {
  // Users
  async createUser(userData) {
    try {
      const userRef = push(ref(database, 'users'));
      const userWithId = {
        ...userData,
        id: userRef.key,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await set(userRef, userWithId);
      return { success: true, data: userWithId };
    } catch (error) {
      console.error('Error creating user:', error);
      return { success: false, error: error.message };
    }
  }

  async getUser(userId) {
    try {
      const userRef = ref(database, `users/${userId}`);
      const snapshot = await get(userRef);
      
      if (snapshot.exists()) {
        return { success: true, data: snapshot.val() };
      } else {
        return { success: false, error: 'User not found' };
      }
    } catch (error) {
      console.error('Error getting user:', error);
      return { success: false, error: error.message };
    }
  }

  async updateUser(userId, userData) {
    try {
      const userRef = ref(database, `users/${userId}`);
      const updates = {
        ...userData,
        updatedAt: serverTimestamp(),
      };
      await update(userRef, updates);
      return { success: true };
    } catch (error) {
      console.error('Error updating user:', error);
      return { success: false, error: error.message };
    }
  }

  // Reports
  async createReport(reportData) {
    try {
      const reportRef = push(ref(database, 'reports'));
      const reportWithId = {
        ...reportData,
        id: reportRef.key,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await set(reportRef, reportWithId);
      
      // Update user's report count
      if (reportData.userId) {
        await this.incrementUserReportCount(reportData.userId);
      }
      
      return { success: true, data: reportWithId };
    } catch (error) {
      console.error('Error creating report:', error);
      return { success: false, error: error.message };
    }
  }

  async getReports(userId = null) {
    try {
      let reportsQuery;
      
      if (userId) {
        reportsQuery = query(
          ref(database, 'reports'),
          orderByChild('userId'),
          equalTo(userId)
        );
      } else {
        reportsQuery = query(
          ref(database, 'reports'),
          limitToLast(50)
        );
      }
      
      const snapshot = await get(reportsQuery);
      
      if (snapshot.exists()) {
        const reports = Object.values(snapshot.val());
        return { success: true, data: reports };
      } else {
        return { success: true, data: [] };
      }
    } catch (error) {
      console.error('Error getting reports:', error);
      return { success: false, error: error.message };
    }
  }

  async updateReport(reportId, reportData) {
    try {
      const reportRef = ref(database, `reports/${reportId}`);
      const updates = {
        ...reportData,
        updatedAt: serverTimestamp(),
      };
      await update(reportRef, updates);
      return { success: true };
    } catch (error) {
      console.error('Error updating report:', error);
      return { success: false, error: error.message };
    }
  }

  // Rewards
  async getRewards() {
    try {
      const rewardsRef = ref(database, 'rewards');
      const snapshot = await get(rewardsRef);
      
      if (snapshot.exists()) {
        const rewards = Object.values(snapshot.val());
        return { success: true, data: rewards };
      } else {
        return { success: true, data: [] };
      }
    } catch (error) {
      console.error('Error getting rewards:', error);
      return { success: false, error: error.message };
    }
  }

  async redeemReward(userId, rewardId) {
    try {
      // Create activity record
      const activityRef = push(ref(database, 'activities'));
      const activity = {
        id: activityRef.key,
        userId,
        type: 'reward_redeemed',
        description: `Redeemed reward ${rewardId}`,
        createdAt: serverTimestamp(),
      };
      await set(activityRef, activity);
      
      return { success: true, data: activity };
    } catch (error) {
      console.error('Error redeeming reward:', error);
      return { success: false, error: error.message };
    }
  }

  // Activities
  async getUserActivities(userId) {
    try {
      const activitiesQuery = query(
        ref(database, 'activities'),
        orderByChild('userId'),
        equalTo(userId),
        limitToLast(20)
      );
      
      const snapshot = await get(activitiesQuery);
      
      if (snapshot.exists()) {
        const activities = Object.values(snapshot.val());
        return { success: true, data: activities };
      } else {
        return { success: true, data: [] };
      }
    } catch (error) {
      console.error('Error getting user activities:', error);
      return { success: false, error: error.message };
    }
  }

  // Leaderboard
  async getLeaderboard() {
    try {
      const usersRef = ref(database, 'users');
      const snapshot = await get(usersRef);
      
      if (snapshot.exists()) {
        const users = Object.values(snapshot.val())
          .sort((a, b) => (b.points || 0) - (a.points || 0))
          .slice(0, 10);
        
        return { success: true, data: users };
      } else {
        return { success: true, data: [] };
      }
    } catch (error) {
      console.error('Error getting leaderboard:', error);
      return { success: false, error: error.message };
    }
  }

  // User Stats
  async getUserStats(userId) {
    try {
      const user = await this.getUser(userId);
      if (!user.success) {
        return user;
      }

      const reports = await this.getReports(userId);
      const activities = await this.getUserActivities(userId);

      const totalReports = reports.success ? reports.data.length : 0;
      const verifiedReports = reports.success ? 
        reports.data.filter(report => report.verified).length : 0;

      const stats = {
        totalReports,
        verifiedReports,
        points: user.data.points || 0,
        level: user.data.level || 1,
        rank: 1, // This would need to be calculated based on leaderboard
        recentActivities: activities.success ? activities.data.slice(0, 5) : [],
      };

      return { success: true, data: stats };
    } catch (error) {
      console.error('Error getting user stats:', error);
      return { success: false, error: error.message };
    }
  }

  // Helper methods
  async incrementUserReportCount(userId) {
    try {
      const userRef = ref(database, `users/${userId}`);
      const snapshot = await get(userRef);
      
      if (snapshot.exists()) {
        const userData = snapshot.val();
        const updates = {
          reportCount: (userData.reportCount || 0) + 1,
          points: (userData.points || 0) + 10, // Award 10 points per report
          updatedAt: serverTimestamp(),
        };
        await update(userRef, updates);
      }
    } catch (error) {
      console.error('Error incrementing user report count:', error);
    }
  }

  // Real-time listeners
  listenToUserData(userId, callback) {
    const userRef = ref(database, `users/${userId}`);
    const unsubscribe = onValue(userRef, (snapshot) => {
      if (snapshot.exists()) {
        callback(snapshot.val());
      }
    });
    return unsubscribe;
  }

  listenToReports(callback) {
    const reportsRef = ref(database, 'reports');
    const unsubscribe = onValue(reportsRef, (snapshot) => {
      if (snapshot.exists()) {
        const reports = Object.values(snapshot.val());
        callback(reports);
      }
    });
    return unsubscribe;
  }

  // Seed data (for testing)
  async seedData() {
    try {
      // Sample users
      const users = [
        {
          name: 'Rahul Kumar',
          phone: '9876543210',
          location: 'Koramangala, Bengaluru',
          level: 3,
          points: 150,
          reportCount: 5,
        },
        {
          name: 'Priya Singh',
          phone: '9876543211',
          location: 'Indiranagar, Bengaluru',
          level: 2,
          points: 120,
          reportCount: 4,
        },
      ];

      // Sample rewards
      const rewards = [
        {
          id: 'reward1',
          title: 'Traffic Safety Badge',
          description: 'Exclusive digital badge for active reporting',
          pointsCost: 50,
          category: 'badge',
          available: true,
        },
        {
          id: 'reward2',
          title: 'Reflective Vest',
          description: 'High-visibility safety vest for road safety',
          pointsCost: 100,
          category: 'safety',
          available: true,
        },
      ];

      // Seed users
      for (const user of users) {
        await this.createUser(user);
      }

      // Seed rewards
      for (const reward of rewards) {
        const rewardRef = ref(database, `rewards/${reward.id}`);
        await set(rewardRef, {
          ...reward,
          createdAt: serverTimestamp(),
        });
      }

      console.log('Sample data seeded successfully!');
      return { success: true };
    } catch (error) {
      console.error('Error seeding data:', error);
      return { success: false, error: error.message };
    }
  }
}

export default new FirebaseService();