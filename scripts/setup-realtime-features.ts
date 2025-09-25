import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, push, onValue, off, serverTimestamp } from 'firebase/database';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD30d8jK7cmuOjZozNlZBAq67McyaevK5o",
  authDomain: "ipolice-65eeb.firebaseapp.com",
  databaseURL: "https://ipolice-65eeb-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "ipolice-65eeb",
  storageBucket: "ipolice-65eeb.firebasestorage.app",
  messagingSenderId: "232642608224",
  appId: "1:232642608224:web:cb42e788fc9850966f1705"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Real-time Features Setup
async function setupRealTimeFeatures() {
  try {
    console.log('🔴 Setting up Real-time Features for iPolice...');
    
    // 1. Live Reports System
    console.log('📊 Configuring live reports system...');
    const liveReportsRef = ref(database, 'realtime/liveReports');
    await set(liveReportsRef, {
      active: {
        // Active reports being processed
      },
      recent: {
        // Recently submitted reports
      },
      statistics: {
        totalToday: 0,
        pendingVerification: 0,
        verified: 0,
        lastUpdated: serverTimestamp()
      }
    });
    
    // 2. User Presence System
    console.log('👥 Setting up user presence tracking...');
    const userSessionsRef = ref(database, 'realtime/userSessions');
    await set(userSessionsRef, {
      online: {
        // Online users will be tracked here
      },
      statistics: {
        totalOnline: 0,
        officers: 0,
        citizens: 0,
        lastUpdated: serverTimestamp()
      }
    });
    
    // 3. Live Notifications System
    console.log('🔔 Configuring notification system...');
    const notificationsRef = ref(database, 'realtime/notifications');
    await set(notificationsRef, {
      global: {
        welcome: {
          id: "welcome_001",
          type: "system",
          title: "Welcome to iPolice TrafficGuardian",
          message: "Start reporting traffic violations and earn rewards!",
          priority: "medium",
          targetAudience: "all",
          createdAt: serverTimestamp(),
          active: true
        }
      },
      user_specific: {
        // User-specific notifications
      },
      push_queue: {
        // Queue for push notifications
      }
    });
    
    // 4. Real-time Analytics
    console.log('📈 Setting up real-time analytics...');
    const analyticsRef = ref(database, 'realtime/analytics');
    await set(analyticsRef, {
      daily: {
        reports: 0,
        verifications: 0,
        newUsers: 0,
        activeUsers: 0,
        date: new Date().toISOString().split('T')[0]
      },
      hourly: {
        // Hourly statistics
      },
      trends: {
        topViolations: [],
        topLocations: [],
        userActivity: []
      },
      lastUpdated: serverTimestamp()
    });
    
    // 5. Emergency Alerts System
    console.log('🚨 Setting up emergency alerts...');
    const emergencyRef = ref(database, 'realtime/emergency');
    await set(emergencyRef, {
      active: {
        // Active emergency situations
      },
      alerts: {
        // Emergency alerts
      },
      settings: {
        autoAlert: true,
        severityThreshold: "high",
        notifyOfficers: true
      }
    });
    
    console.log('✅ Real-time features configured successfully!');
    return true;
    
  } catch (error) {
    console.error('❌ Real-time setup failed:', error);
    throw error;
  }
}

// Test Real-time Functionality
async function testRealTimeFeatures() {
  try {
    console.log('🧪 Testing real-time functionality...');
    
    // Test 1: Live Report Simulation
    console.log('   📊 Testing live reports...');
    const testReportRef = push(ref(database, 'realtime/liveReports/active'));
    await set(testReportRef, {
      id: testReportRef.key,
      type: "test_report",
      location: "Test Location",
      severity: "medium",
      timestamp: serverTimestamp(),
      status: "active"
    });
    
    // Test 2: User Session Simulation
    console.log('   👤 Testing user sessions...');
    const testSessionRef = ref(database, 'realtime/userSessions/online/test_user');
    await set(testSessionRef, {
      userId: "test_user",
      role: "citizen",
      location: "Bengaluru",
      joinedAt: serverTimestamp(),
      lastSeen: serverTimestamp()
    });
    
    // Test 3: Notification System
    console.log('   🔔 Testing notifications...');
    const testNotificationRef = push(ref(database, 'realtime/notifications/global'));
    await set(testNotificationRef, {
      id: testNotificationRef.key,
      type: "test",
      title: "Real-time Test Notification",
      message: "This is a test of the real-time notification system",
      priority: "low",
      createdAt: serverTimestamp(),
      active: true
    });
    
    // Test 4: Real-time Listener
    console.log('   👂 Testing real-time listeners...');
    const listenerRef = ref(database, 'realtime/systemStatus');
    
    return new Promise((resolve) => {
      const listener = onValue(listenerRef, (snapshot) => {
        if (snapshot.exists()) {
          console.log('   ✅ Real-time listener working - received data update');
          off(listenerRef, 'value', listener);
          resolve(true);
        }
      });
      
      // Update the data to trigger the listener
      setTimeout(() => {
        set(listenerRef, {
          status: "testing",
          timestamp: serverTimestamp(),
          realTimeTest: true
        });
      }, 1000);
    });
    
  } catch (error) {
    console.error('❌ Real-time testing failed:', error);
    return false;
  }
}

// Clean up test data
async function cleanupTestData() {
  try {
    console.log('🧹 Cleaning up test data...');
    
    // Remove test report
    await set(ref(database, 'realtime/liveReports/active'), null);
    
    // Remove test session
    await set(ref(database, 'realtime/userSessions/online/test_user'), null);
    
    // Keep test notification for demo purposes
    
    console.log('✅ Test data cleaned up');
  } catch (error) {
    console.error('⚠️  Cleanup warning:', error);
  }
}

// Main execution
async function main() {
  console.log('🔥 iPolice Real-time Features Setup');
  console.log('=' .repeat(50));
  
  try {
    // Setup real-time features
    await setupRealTimeFeatures();
    
    // Test the features
    const testResult = await testRealTimeFeatures();
    
    if (testResult) {
      console.log('✅ All real-time tests passed!');
    } else {
      console.log('⚠️  Some real-time tests failed');
    }
    
    // Clean up test data
    await cleanupTestData();
    
    console.log('\n🎉 Real-time Features Setup Complete!');
    console.log('🚀 Your iPolice app now supports:');
    console.log('   ✅ Live traffic reports');
    console.log('   ✅ User presence tracking');
    console.log('   ✅ Real-time notifications');
    console.log('   ✅ Live analytics');
    console.log('   ✅ Emergency alerts');
    
    process.exit(0);
  } catch (error) {
    console.error('\n💥 Setup failed:', error);
    process.exit(1);
  }
}

// Run setup
main().catch(console.error);

export { setupRealTimeFeatures, testRealTimeFeatures };
