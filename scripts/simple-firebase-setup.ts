import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, serverTimestamp } from 'firebase/database';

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

console.log('🔥 Initializing Firebase...');
console.log('📍 Database URL:', firebaseConfig.databaseURL);

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Simple test data
const testData = {
  test: {
    message: "Hello from TrafficGuardian!",
    timestamp: Date.now(),
    status: "connected"
  },
  users: {
    user1: {
      id: 1,
      name: "Test User",
      location: "Bengaluru",
      points: 100,
      level: 1,
      createdAt: Date.now()
    }
  },
  reports: {
    report1: {
      id: 1,
      userId: 1,
      title: "Test Report",
      description: "This is a test traffic violation report",
      location: "Test Location",
      status: "pending",
      createdAt: Date.now()
    }
  },
  rewards: {
    reward1: {
      id: 1,
      title: "Test Badge",
      description: "Test reward for testing",
      pointsCost: 50,
      available: true,
      createdAt: Date.now()
    }
  },
  activities: {
    activity1: {
      id: 1,
      userId: 1,
      type: "test",
      title: "Test Activity",
      description: "Test activity for database setup",
      points: 10,
      createdAt: Date.now()
    }
  },
  systemStatus: {
    status: "active",
    version: "1.0.0",
    lastUpdated: Date.now(),
    setupComplete: true
  }
};

async function setupDatabase() {
  try {
    console.log('📊 Setting up database structure...');
    
    // Set the data
    await set(ref(database), testData);
    
    console.log('✅ Database setup completed successfully!');
    console.log('📈 Created structure with:');
    console.log('   - Test connection data');
    console.log('   - 1 sample user');
    console.log('   - 1 sample report');
    console.log('   - 1 sample reward');
    console.log('   - 1 sample activity');
    console.log('   - System status');
    
    console.log('\n🎉 Your Firebase Realtime Database is ready!');
    console.log('🔗 You can view it at: https://console.firebase.google.com/project/ipolice-65eeb/database');
    
    return true;
  } catch (error) {
    console.error('❌ Setup failed:', error);
    
    if (error.code === 'PERMISSION_DENIED') {
      console.log('\n💡 To fix this:');
      console.log('1. Go to Firebase Console: https://console.firebase.google.com/project/ipolice-65eeb/database');
      console.log('2. Click on "Rules" tab');
      console.log('3. Set rules to:');
      console.log('   {');
      console.log('     "rules": {');
      console.log('       ".read": true,');
      console.log('       ".write": true');
      console.log('     }');
      console.log('   }');
      console.log('4. Click "Publish"');
      console.log('5. Run this script again');
    }
    
    return false;
  }
}

// Run setup
console.log('🚀 Starting Firebase Realtime Database setup...');
setupDatabase()
  .then((success) => {
    if (success) {
      console.log('\n✅ Setup completed successfully!');
      process.exit(0);
    } else {
      console.log('\n❌ Setup failed!');
      process.exit(1);
    }
  })
  .catch((error) => {
    console.error('\n💥 Unexpected error:', error);
    process.exit(1);
  });
