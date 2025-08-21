import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TabNavigator({ navigation, activeTab, setActiveTab }) {
  const tabs = [
    { name: 'Home', icon: 'home', screen: 'Home' },
    { name: 'Report', icon: 'add-circle', screen: 'Report' },
    { name: 'Reports', icon: 'list', screen: 'ViewReports' },
    { name: 'Rewards', icon: 'gift', screen: 'Rewards' },
    { name: 'Profile', icon: 'person', screen: 'Profile' },
  ];

  const handleTabPress = (tab) => {
    setActiveTab(tab.screen);
    navigation.navigate(tab.screen);
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.screen}
          style={[
            styles.tab,
            activeTab === tab.screen && styles.activeTab
          ]}
          onPress={() => handleTabPress(tab)}
        >
          <Ionicons
            name={tab.icon}
            size={24}
            color={activeTab === tab.screen ? '#007AFF' : '#8E8E93'}
          />
          <Text style={[
            styles.tabText,
            activeTab === tab.screen && styles.activeTabText
          ]}>
            {tab.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingBottom: 20,
    paddingTop: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeTab: {
    // Additional styling for active tab
  },
  tabText: {
    fontSize: 10,
    color: '#8E8E93',
    marginTop: 4,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#007AFF',
    fontWeight: '600',
  },
});