import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FirebaseService from '../services/FirebaseService';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      
      // Load user session
      const userSession = await AsyncStorage.getItem('userSession');
      if (userSession) {
        const session = JSON.parse(userSession);
        setUser(session);
      }

      // Load user stats and leaderboard
      const [statsResult, leaderboardResult] = await Promise.all([
        FirebaseService.getUserStats('1'), // Mock user ID
        FirebaseService.getLeaderboard()
      ]);

      if (statsResult.success) {
        setStats(statsResult.data);
      }

      if (leaderboardResult.success) {
        setLeaderboard(leaderboardResult.data);
      }
    } catch (error) {
      console.error('Error loading profile data:', error);
      Alert.alert('Error', 'Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('userSession');
            navigation.replace('Splash');
          }
        }
      ]
    );
  };

  const getUserRank = () => {
    if (!stats || !leaderboard.length) return 'N/A';
    
    // Find user's position in leaderboard
    const userPosition = leaderboard.findIndex(user => user.id === '1') + 1;
    return userPosition > 0 ? `#${userPosition}` : 'N/A';
  };

  const getLevelProgress = () => {
    if (!stats) return 0;
    
    const currentLevelMin = (stats.level - 1) * 100;
    const nextLevelMin = stats.level * 100;
    const progress = ((stats.points - currentLevelMin) / (nextLevelMin - currentLevelMin)) * 100;
    
    return Math.min(Math.max(progress, 0), 100);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.phone ? user.phone.charAt(0) : 'U'}
              </Text>
            </View>
            <View style={styles.rankBadge}>
              <Text style={styles.rankText}>{getUserRank()}</Text>
            </View>
          </View>
          
          <Text style={styles.userName}>
            {user?.phone ? `+91 ${user.phone}` : 'User'}
          </Text>
          <Text style={styles.userTitle}>Community Reporter</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats?.totalReports || 0}</Text>
            <Text style={styles.statLabel}>Reports</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats?.verifiedReports || 0}</Text>
            <Text style={styles.statLabel}>Verified</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats?.points || 0}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats?.level || 1}</Text>
            <Text style={styles.statLabel}>Level</Text>
          </View>
        </View>

        {/* Level Progress */}
        <View style={styles.levelCard}>
          <View style={styles.levelHeader}>
            <Text style={styles.levelTitle}>Level {stats?.level || 1}</Text>
            <Text style={styles.levelNext}>Next: Level {(stats?.level || 1) + 1}</Text>
          </View>
          
          <View style={styles.progressBar}>
            <View 
              style={[styles.progressFill, { width: `${getLevelProgress()}%` }]} 
            />
          </View>
          
          <Text style={styles.progressText}>
            {stats?.points || 0} / {(stats?.level || 1) * 100} points
          </Text>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          
          <View style={styles.achievementsList}>
            <View style={[styles.achievementCard, stats?.totalReports >= 1 && styles.achievementUnlocked]}>
              <Text style={styles.achievementIcon}>🏁</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>First Report</Text>
                <Text style={styles.achievementDescription}>Submit your first violation report</Text>
              </View>
              {stats?.totalReports >= 1 && (
                <Text style={styles.achievementStatus}>✓</Text>
              )}
            </View>

            <View style={[styles.achievementCard, stats?.totalReports >= 5 && styles.achievementUnlocked]}>
              <Text style={styles.achievementIcon}>🎯</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>Active Reporter</Text>
                <Text style={styles.achievementDescription}>Submit 5 violation reports</Text>
              </View>
              {stats?.totalReports >= 5 && (
                <Text style={styles.achievementStatus}>✓</Text>
              )}
            </View>

            <View style={[styles.achievementCard, stats?.verifiedReports >= 1 && styles.achievementUnlocked]}>
              <Text style={styles.achievementIcon}>✅</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>Verified Reporter</Text>
                <Text style={styles.achievementDescription}>Get your first report verified</Text>
              </View>
              {stats?.verifiedReports >= 1 && (
                <Text style={styles.achievementStatus}>✓</Text>
              )}
            </View>

            <View style={[styles.achievementCard, stats?.points >= 100 && styles.achievementUnlocked]}>
              <Text style={styles.achievementIcon}>💯</Text>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>Century Club</Text>
                <Text style={styles.achievementDescription}>Earn 100 points</Text>
              </View>
              {stats?.points >= 100 && (
                <Text style={styles.achievementStatus}>✓</Text>
              )}
            </View>
          </div>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Report')}
          >
            <Text style={styles.actionIcon}>📸</Text>
            <Text style={styles.actionText}>Report New Violation</Text>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('ViewReports')}
          >
            <Text style={styles.actionIcon}>📋</Text>
            <Text style={styles.actionText}>View My Reports</Text>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Rewards')}
          >
            <Text style={styles.actionIcon}>🎁</Text>
            <Text style={styles.actionText}>Rewards Store</Text>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>iPolice Bengaluru</Text>
          <Text style={styles.infoSubtitle}>Version 1.0.0</Text>
          <Text style={styles.infoDescription}>
            Revolutionizing Traffic Management in Bengaluru through community-driven reporting
          </Text>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    color: '#6b7280',
    fontSize: 16,
  },
  header: {
    backgroundColor: '#1e40af',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    paddingVertical: 8,
  },
  backText: {
    color: '#ffffff',
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  logoutButton: {
    backgroundColor: '#ffffff20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  logoutText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1e40af',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  rankBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: '#f59e0b',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  rankText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  userTitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  levelCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    marginBottom: 32,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  levelTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  levelNext: {
    fontSize: 12,
    color: '#6b7280',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: 8,
    backgroundColor: '#059669',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    opacity: 0.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  achievementUnlocked: {
    opacity: 1,
  },
  achievementIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 2,
  },
  achievementDescription: {
    fontSize: 12,
    color: '#6b7280',
  },
  achievementStatus: {
    fontSize: 20,
    color: '#059669',
  },
  actionButton: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    color: '#1f2937',
  },
  actionArrow: {
    fontSize: 16,
    color: '#6b7280',
  },
  infoCard: {
    backgroundColor: '#eff6ff',
    marginHorizontal: 24,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 32,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 4,
  },
  infoSubtitle: {
    fontSize: 14,
    color: '#3b82f6',
    marginBottom: 8,
  },
  infoDescription: {
    fontSize: 12,
    color: '#1e40af',
    textAlign: 'center',
    lineHeight: 18,
  },
});