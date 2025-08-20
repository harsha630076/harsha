import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import FirebaseService from '../services/FirebaseService';

export default function RewardsScreen({ navigation }) {
  const [rewards, setRewards] = useState([]);
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load rewards and user stats in parallel
      const [rewardsResult, statsResult] = await Promise.all([
        FirebaseService.getRewards(),
        FirebaseService.getUserStats('1') // Mock user ID
      ]);

      if (rewardsResult.success) {
        setRewards(rewardsResult.data);
      }

      if (statsResult.success) {
        setUserStats(statsResult.data);
      }
    } catch (error) {
      console.error('Error loading rewards data:', error);
      Alert.alert('Error', 'Failed to load rewards data');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleRedeemReward = async (reward) => {
    if (!userStats) {
      Alert.alert('Error', 'Unable to load user statistics');
      return;
    }

    if (userStats.points < reward.pointsCost) {
      Alert.alert(
        'Insufficient Points',
        `You need ${reward.pointsCost} points to redeem this reward. You currently have ${userStats.points} points.`
      );
      return;
    }

    Alert.alert(
      'Redeem Reward',
      `Are you sure you want to redeem "${reward.title}" for ${reward.pointsCost} points?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Redeem',
          onPress: async () => {
            try {
              const result = await FirebaseService.redeemReward('1', reward.id);
              
              if (result.success) {
                Alert.alert(
                  'Success!',
                  `You have successfully redeemed "${reward.title}". Your reward will be processed shortly.`
                );
                // Reload data to update points
                await loadData();
              } else {
                Alert.alert('Error', 'Failed to redeem reward. Please try again.');
              }
            } catch (error) {
              console.error('Error redeeming reward:', error);
              Alert.alert('Error', 'An error occurred while redeeming the reward.');
            }
          }
        }
      ]
    );
  };

  const getCategoryIcon = (category) => {
    const icons = {
      badge: '🏆',
      safety: '🦺',
      gift: '🎁',
      voucher: '🎟️',
      merchandise: '👕',
    };
    return icons[category] || '🎁';
  };

  const getCategoryColor = (category) => {
    const colors = {
      badge: '#f59e0b',
      safety: '#059669',
      gift: '#dc2626',
      voucher: '#7c3aed',
      merchandise: '#2563eb',
    };
    return colors[category] || '#6b7280';
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="light" />
        <Text style={styles.loadingText}>Loading rewards...</Text>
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
        <Text style={styles.headerTitle}>Rewards Store</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Points Balance */}
      <View style={styles.balanceCard}>
        <View style={styles.balanceContent}>
          <Text style={styles.balanceTitle}>Your Points</Text>
          <Text style={styles.balanceAmount}>{userStats?.points || 0}</Text>
        </View>
        <View style={styles.balanceIcon}>
          <Text style={styles.balanceEmoji}>⭐</Text>
        </View>
      </View>

      {/* Rewards List */}
      <ScrollView 
        style={styles.rewardsList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Available Rewards</Text>
        
        {rewards.length > 0 ? (
          rewards.map((reward, index) => {
            const canAfford = userStats && userStats.points >= reward.pointsCost;
            const isAvailable = reward.available !== false;
            
            return (
              <View key={reward.id || index} style={styles.rewardCard}>
                <View style={styles.rewardHeader}>
                  <View style={styles.rewardTitleContainer}>
                    <Text style={styles.rewardIcon}>
                      {getCategoryIcon(reward.category)}
                    </Text>
                    <View style={styles.rewardTitleText}>
                      <Text style={styles.rewardTitle}>{reward.title}</Text>
                      <Text style={styles.rewardDescription}>{reward.description}</Text>
                    </View>
                  </View>
                  
                  <View style={[
                    styles.categoryBadge, 
                    { backgroundColor: getCategoryColor(reward.category) }
                  ]}>
                    <Text style={styles.categoryText}>
                      {reward.category?.toUpperCase() || 'REWARD'}
                    </Text>
                  </View>
                </View>

                <View style={styles.rewardFooter}>
                  <View style={styles.pointsContainer}>
                    <Text style={styles.pointsAmount}>{reward.pointsCost}</Text>
                    <Text style={styles.pointsLabel}>points</Text>
                  </View>
                  
                  <TouchableOpacity
                    style={[
                      styles.redeemButton,
                      (!canAfford || !isAvailable) && styles.disabledButton
                    ]}
                    onPress={() => handleRedeemReward(reward)}
                    disabled={!canAfford || !isAvailable}
                  >
                    <Text style={[
                      styles.redeemButtonText,
                      (!canAfford || !isAvailable) && styles.disabledButtonText
                    ]}>
                      {!isAvailable ? 'Out of Stock' : !canAfford ? 'Insufficient Points' : 'Redeem'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🎁</Text>
            <Text style={styles.emptyTitle}>No Rewards Available</Text>
            <Text style={styles.emptyDescription}>
              Check back later for new rewards or earn more points by reporting violations
            </Text>
          </View>
        )}

        {/* How to Earn Points */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>How to Earn Points</Text>
          <View style={styles.infoList}>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>📸</Text>
              <Text style={styles.infoText}>Report a violation: +10 points</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>✅</Text>
              <Text style={styles.infoText}>Verified report: +20 bonus points</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>🏆</Text>
              <Text style={styles.infoText}>Top contributor monthly: +50 points</Text>
            </View>
          </View>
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
  placeholder: {
    width: 60,
  },
  balanceCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    marginTop: -8,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  balanceContent: {
    flex: 1,
  },
  balanceTitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  balanceIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fef3c7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceEmoji: {
    fontSize: 28,
  },
  rewardsList: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  rewardCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rewardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  rewardTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  rewardIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  rewardTitleText: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  rewardDescription: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
  },
  rewardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    paddingTop: 16,
  },
  pointsContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  pointsAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f59e0b',
    marginRight: 4,
  },
  pointsLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  redeemButton: {
    backgroundColor: '#059669',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  disabledButton: {
    backgroundColor: '#e5e7eb',
  },
  redeemButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  disabledButtonText: {
    color: '#9ca3af',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
  },
  infoCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 20,
    marginTop: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 12,
  },
  infoList: {
    gap: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#1e40af',
  },
});