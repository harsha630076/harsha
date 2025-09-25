import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, get, serverTimestamp } from 'firebase/database';

// Firebase configuration with your provided credentials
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

// Database structure for TrafficGuardian app
const databaseStructure = {
  // Users table
  users: {
    user1: {
      id: 1,
      username: "karan.singh",
      password: "password123",
      name: "Karan Singh",
      location: "Koramangala, Bengaluru",
      profilePicture: null,
      points: 1250,
      rank: 1,
      level: 3,
      pointsToNextLevel: 250,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    },
    user2: {
      id: 2,
      username: "priya.sharma",
      password: "password123",
      name: "Priya Sharma",
      location: "Indiranagar, Bengaluru",
      profilePicture: null,
      points: 980,
      rank: 2,
      level: 2,
      pointsToNextLevel: 20,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    },
    user3: {
      id: 3,
      username: "amit.tech",
      password: "password123",
      name: "Amit Patel",
      location: "Whitefield, Bengaluru",
      profilePicture: null,
      points: 750,
      rank: 3,
      level: 2,
      pointsToNextLevel: 250,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }
  },

  // Reports table
  reports: {
    report1: {
      id: 1,
      userId: 1,
      title: "Illegal Parking in No-Parking Zone",
      description: "Multiple vehicles parked in a clearly marked no-parking zone outside Metro Station",
      location: "MG Road Metro Station, Bengaluru",
      violationType: "illegal_parking",
      status: "verified",
      points: 50,
      mediaUrl: null,
      mediaType: null,
      createdAt: serverTimestamp(),
      verifiedAt: serverTimestamp()
    },
    report2: {
      id: 2,
      userId: 1,
      title: "Traffic Light Violation",
      description: "Vehicle ran red light at busy intersection during peak hours",
      location: "Silk Board Junction, Bengaluru",
      violationType: "traffic_light_violation",
      status: "verified",
      points: 75,
      mediaUrl: null,
      mediaType: null,
      createdAt: serverTimestamp(),
      verifiedAt: serverTimestamp()
    },
    report3: {
      id: 3,
      userId: 2,
      title: "Wrong Way Driving",
      description: "Motorcycle driving against traffic flow on one-way street",
      location: "Brigade Road, Bengaluru",
      violationType: "wrong_way_driving",
      status: "pending",
      points: 0,
      mediaUrl: null,
      mediaType: null,
      createdAt: serverTimestamp(),
      verifiedAt: null
    }
  },

  // Rewards table
  rewards: {
    reward1: {
      id: 1,
      title: "Traffic Safety Badge",
      description: "Exclusive digital badge for active reporting",
      pointsCost: 50,
      category: "badge",
      available: true,
      createdAt: serverTimestamp()
    },
    reward2: {
      id: 2,
      title: "Reflective Vest",
      description: "High-visibility safety vest for road safety",
      pointsCost: 100,
      category: "safety",
      available: true,
      createdAt: serverTimestamp()
    },
    reward3: {
      id: 3,
      title: "Traffic Awareness Certificate",
      description: "Official certificate recognizing contribution to traffic safety",
      pointsCost: 200,
      category: "certificate",
      available: true,
      createdAt: serverTimestamp()
    }
  },

  // Activities table
  activities: {
    activity1: {
      id: 1,
      userId: 1,
      type: "report_verified",
      title: "Report Verified",
      description: "Your illegal parking report has been verified. You earned 50 points!",
      points: 50,
      createdAt: serverTimestamp(),
      metadata: JSON.stringify({ reportId: 1, location: "MG Road Metro Station" })
    },
    activity2: {
      id: 2,
      userId: 1,
      type: "report_verified",
      title: "Report Verified",
      description: "Your traffic light violation report has been verified. You earned 75 points!",
      points: 75,
      createdAt: serverTimestamp(),
      metadata: JSON.stringify({ reportId: 2, location: "Silk Board Junction" })
    },
    activity3: {
      id: 3,
      userId: 1,
      type: "level_up",
      title: "Level Up!",
      description: "Congratulations! You've reached Level 3!",
      points: 0,
      createdAt: serverTimestamp(),
      metadata: JSON.stringify({ newLevel: 3, totalPoints: 1250 })
    }
  },

  // Real-time data nodes
  realtime: {
    // Live traffic reports
    liveReports: {
      // This will be populated with real-time reports
    },
    
    // User sessions
    userSessions: {
      // Track active users
    },
    
    // Notifications
    notifications: {
      // Real-time notifications
    },
    
    // System status
    systemStatus: {
      lastUpdated: serverTimestamp(),
      status: "active",
      version: "1.0.0"
    }
  }
};

// Function to setup Firebase Realtime Database
export async function setupFirebaseDatabase() {
  try {
    console.log('🚀 Setting up Firebase Realtime Database...');
    console.log('📍 Database URL:', firebaseConfig.databaseURL);
    
    // Check if database is accessible
    const testRef = ref(database, '.info/connected');
    const snapshot = await get(testRef);
    
    if (snapshot.exists()) {
      console.log('✅ Firebase connection successful!');
    } else {
      console.log('⚠️  Firebase connection status unknown, proceeding...');
    }

    // Set up the database structure
    console.log('📊 Creating database structure...');
    await set(ref(database), databaseStructure);
    
    console.log('✅ Firebase Realtime Database setup completed successfully!');
    console.log('\n📈 Database Structure Created:');
    console.log(`   👥 Users: ${Object.keys(databaseStructure.users).length} sample users`);
    console.log(`   📋 Reports: ${Object.keys(databaseStructure.reports).length} sample reports`);
    console.log(`   🎁 Rewards: ${Object.keys(databaseStructure.rewards).length} rewards`);
    console.log(`   📱 Activities: ${Object.keys(databaseStructure.activities).length} activities`);
    console.log(`   🔴 Real-time nodes: Set up for live data`);
    
    console.log('\n🌐 Your Firebase Realtime Database is ready!');
    console.log('🔗 Access your database at:', firebaseConfig.databaseURL);
    
    return true;
  } catch (error) {
    console.error('❌ Error setting up Firebase database:', error);
    throw error;
  }
}

// Function to test database connectivity
export async function testFirebaseConnection() {
  try {
    console.log('🔍 Testing Firebase connection...');
    
    // Test read operation
    const usersRef = ref(database, 'users');
    const snapshot = await get(usersRef);
    
    if (snapshot.exists()) {
      const users = snapshot.val();
      console.log('✅ Database read test successful!');
      console.log(`📊 Found ${Object.keys(users).length} users in database`);
      return true;
    } else {
      console.log('⚠️  No data found in database');
      return false;
    }
  } catch (error) {
    console.error('❌ Database connection test failed:', error);
    return false;
  }
}

// Run the setup
setupFirebaseDatabase()
  .then(() => {
    console.log('\n🎉 Setup completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Setup failed:', error);
    process.exit(1);
  });
