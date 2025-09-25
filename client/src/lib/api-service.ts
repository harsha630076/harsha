// Mobile-compatible API service that works both online and offline
// Designed for Android/iOS APK builds with Cordova/PhoneGap

import { mobileStorage } from './mobile-storage';

export class ApiService {
  private static baseUrl = '';
  
  // Initialize API service - detects if running in mobile app or web
  static initialize() {
    // In mobile app (Capacitor), use the server URL
    if (window.Capacitor || window.cordova || window.PhoneGap) {
      // For mobile apps - REPLACE WITH YOUR ACTUAL SERVER URL
      // Examples:
      // this.baseUrl = 'https://your-domain.com';
      // this.baseUrl = 'https://your-app.herokuapp.com';
      // this.baseUrl = 'https://your-server.railway.app';
      this.baseUrl = 'https://ipolice-server.onrender.com'; // Replace with your actual server URL
    } else {
      // For web development, use relative URLs
      this.baseUrl = '';
    }
  }

  // Check if device is online
  private static isOnline(): boolean {
    if (navigator.onLine !== undefined) {
      return navigator.onLine;
    }
    return true; // Assume online if can't detect
  }

  // Generic fetch with offline fallback
  private static async fetchWithFallback<T>(
    endpoint: string, 
    options?: RequestInit,
    fallbackFn?: () => Promise<T>
  ): Promise<T> {
    try {
      if (!this.isOnline() && fallbackFn) {
        console.log('Device offline, using local storage fallback');
        return await fallbackFn();
      }

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API call failed for ${endpoint}:`, error);
      
      // If online request fails and we have a fallback, use it
      if (fallbackFn) {
        console.log('API call failed, using local storage fallback');
        return await fallbackFn();
      }
      
      throw error;
    }
  }

  // User API methods
  static async getUser(userId: number) {
    return this.fetchWithFallback(
      `/api/users/${userId}`,
      { method: 'GET' },
      () => mobileStorage.getUser(userId)
    );
  }

  static async getUserStats(userId: number) {
    return this.fetchWithFallback(
      `/api/users/${userId}/stats`,
      { method: 'GET' },
      () => mobileStorage.getUserStats(userId)
    );
  }

  static async updateUser(userId: number, data: { name?: string; location?: string }) {
    try {
      const response = await this.fetchWithFallback(
        `/api/users/${userId}`,
        {
          method: 'PUT',
          body: JSON.stringify(data),
        }
      );

      // Also update local storage for offline access
      if (this.isOnline()) {
        await mobileStorage.updateUser(userId, data);
      }

      return response;
    } catch (error) {
      // If online update fails, at least update locally
      console.log('Online update failed, updating locally only');
      return await mobileStorage.updateUser(userId, data);
    }
  }

  // Profile picture upload with mobile compatibility
  static async uploadProfilePicture(userId: number, file: File) {
    try {
      const formData = new FormData();
      formData.append('profilePicture', file);
      formData.append('userId', userId.toString());

      const response = await fetch(`${this.baseUrl}/api/users/profile-picture`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload profile picture');
      }

      const result = await response.json();
      
      // Also store locally for offline access
      if (result.profilePicture) {
        await mobileStorage.updateUser(userId, { profilePicture: result.profilePicture });
      }

      return result;
    } catch (error) {
      // Fallback to local storage for offline
      console.log('Online upload failed, storing locally');
      return await mobileStorage.updateProfilePicture(userId, file);
    }
  }

  // Reports API methods
  static async getUserReports(userId: number) {
    return this.fetchWithFallback(
      `/api/reports/user/${userId}`,
      { method: 'GET' },
      () => mobileStorage.getUserReports(userId)
    );
  }

  static async getUserActivities(userId: number) {
    return this.fetchWithFallback(
      `/api/activities/user/${userId}`,
      { method: 'GET' },
      () => mobileStorage.getUserActivities(userId)
    );
  }

  // Rewards API methods
  static async getRewards() {
    return this.fetchWithFallback(
      '/api/rewards',
      { method: 'GET' },
      async () => {
        // Fallback rewards for offline mode
        return [
          {
            id: 1,
            name: 'Traffic Safety Badge',
            category: 'safety',
            points: 100,
            description: 'Recognition for traffic safety contributions',
            available: true
          },
          {
            id: 2,
            name: 'Community Hero Award',
            category: 'community',
            points: 200,
            description: 'Outstanding community service award',
            available: true
          }
        ];
      }
    );
  }

  static async getLeaderboard() {
    return this.fetchWithFallback(
      '/api/leaderboard',
      { method: 'GET' },
      async () => {
        // Fallback leaderboard for offline mode
        const user = await mobileStorage.getUser(1);
        return user ? [user] : [];
      }
    );
  }

  // Authentication methods
  static async mobileLogin(mobile: string) {
    // Always try server first for authentication
    try {
      const response = await fetch(`${this.baseUrl}/api/auth/mobile-login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mobile }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      return await response.json();
    } catch (error) {
      console.error('Mobile login failed:', error);
      throw error;
    }
  }

  static async registerUser(name: string, mobile: string) {
    // Always try server first for registration
    try {
      const response = await fetch(`${this.baseUrl}/api/users/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, mobile }),
      });

      if (!response.ok) {
        throw new Error('Registration failed');
      }

      return await response.json();
    } catch (error) {
      console.error('User registration failed:', error);
      throw error;
    }
  }

  // Sync methods for mobile apps
  static async syncOfflineData() {
    if (!this.isOnline()) {
      console.log('Device offline, cannot sync');
      return;
    }

    try {
      // Sync any pending offline data to server
      console.log('Syncing offline data to server...');
      // Implementation depends on your offline data structure
    } catch (error) {
      console.error('Failed to sync offline data:', error);
    }
  }
}

// Initialize API service when module loads
ApiService.initialize();

export default ApiService;
