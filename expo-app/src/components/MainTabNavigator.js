import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import HomeScreen from '../screens/HomeScreen';
import ReportScreen from '../screens/ReportScreen';
import ViewReportsScreen from '../screens/ViewReportsScreen';
import RewardsScreen from '../screens/RewardsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TabNavigator from '../navigation/TabNavigator';

export default function MainTabNavigator({ navigation }) {
  const [activeTab, setActiveTab] = useState('Home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'Home':
        return <HomeScreen navigation={navigation} />;
      case 'Report':
        return <ReportScreen navigation={navigation} />;
      case 'ViewReports':
        return <ViewReportsScreen navigation={navigation} />;
      case 'Rewards':
        return <RewardsScreen navigation={navigation} />;
      case 'Profile':
        return <ProfileScreen navigation={navigation} />;
      default:
        return <HomeScreen navigation={navigation} />;
    }
  };

  // Create a navigation object that includes tab switching
  const enhancedNavigation = {
    ...navigation,
    navigate: (routeName, params) => {
      if (['Home', 'Report', 'ViewReports', 'Rewards', 'Profile'].includes(routeName)) {
        setActiveTab(routeName);
      } else {
        navigation.navigate(routeName, params);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {React.cloneElement(renderScreen(), { navigation: enhancedNavigation })}
      </View>
      <TabNavigator 
        navigation={navigation} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
});