import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, serverTimestamp } from 'firebase/database';

// Firebase configuration for iPolice app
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

// Comprehensive iPolice Database Schema
const iPoliceDatabase = {
  // User Management
  users: {
    user_001: {
      id: "user_001",
      username: "officer_kumar",
      email: "kumar@ipolice.gov.in",
      name: "Inspector Rajesh Kumar",
      phone: "+91-9876543210",
      role: "traffic_officer",
      department: "Traffic Police",
      location: {
        city: "Bengaluru",
        state: "Karnataka",
        district: "Bengaluru Urban",
        station: "Koramangala Traffic Police Station"
      },
      profile: {
        badgeNumber: "TP001",
        rank: "Inspector",
        experience: "8 years",
        specialization: "Traffic Management"
      },
      stats: {
        points: 1250,
        level: 5,
        reportsVerified: 45,
        totalReports: 12,
        accuracy: 95.5
      },
      preferences: {
        notifications: true,
        language: "en",
        theme: "light"
      },
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastActive: serverTimestamp(),
      status: "active"
    },
    user_002: {
      id: "user_002",
      username: "citizen_priya",
      email: "priya.sharma@gmail.com",
      name: "Priya Sharma",
      phone: "+91-9876543211",
      role: "citizen",
      department: null,
      location: {
        city: "Bengaluru",
        state: "Karnataka",
        district: "Bengaluru Urban",
        area: "Indiranagar"
      },
      profile: {
        occupation: "Software Engineer",
        verified: true,
        citizenId: "CIT001"
      },
      stats: {
        points: 850,
        level: 3,
        reportsSubmitted: 8,
        reportsVerified: 6,
        accuracy: 87.5
      },
      preferences: {
        notifications: true,
        language: "en",
        theme: "dark"
      },
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastActive: serverTimestamp(),
      status: "active"
    }
  },

  // Traffic Violation Reports
  reports: {
    report_001: {
      id: "report_001",
      reporterId: "user_002",
      title: "Illegal Parking in No-Parking Zone",
      description: "Multiple vehicles parked in clearly marked no-parking zone outside Metro Station during peak hours",
      category: "parking_violation",
      severity: "medium",
      location: {
        address: "MG Road Metro Station, Bengaluru",
        coordinates: {
          latitude: 12.9716,
          longitude: 77.5946
        },
        landmark: "Near Metro Station Exit 2",
        area: "MG Road",
        city: "Bengaluru"
      },
      violation: {
        type: "illegal_parking",
        vehicleType: "car",
        vehicleNumber: "KA01AB1234",
        timeOfViolation: serverTimestamp(),
        trafficRule: "No parking in designated no-parking zones"
      },
      media: {
        photos: [
          "https://storage.googleapis.com/ipolice-65eeb.appspot.com/reports/report_001_photo1.jpg",
          "https://storage.googleapis.com/ipolice-65eeb.appspot.com/reports/report_001_photo2.jpg"
        ],
        videos: [],
        audioNotes: null
      },
      status: "verified",
      verification: {
        verifiedBy: "user_001",
        verifiedAt: serverTimestamp(),
        verificationNotes: "Violation confirmed. Fine issued to vehicle owner.",
        actionTaken: "fine_issued"
      },
      priority: "medium",
      points: 50,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    },
    report_002: {
      id: "report_002",
      reporterId: "user_002",
      title: "Traffic Signal Violation",
      description: "Vehicle ran red light at busy intersection during peak traffic hours",
      category: "signal_violation",
      severity: "high",
      location: {
        address: "Silk Board Junction, Bengaluru",
        coordinates: {
          latitude: 12.9165,
          longitude: 77.6224
        },
        landmark: "Silk Board Signal",
        area: "Silk Board",
        city: "Bengaluru"
      },
      violation: {
        type: "red_light_violation",
        vehicleType: "motorcycle",
        vehicleNumber: "KA02CD5678",
        timeOfViolation: serverTimestamp(),
        trafficRule: "Vehicles must stop at red traffic signals"
      },
      media: {
        photos: ["https://storage.googleapis.com/ipolice-65eeb.appspot.com/reports/report_002_photo1.jpg"],
        videos: ["https://storage.googleapis.com/ipolice-65eeb.appspot.com/reports/report_002_video1.mp4"],
        audioNotes: null
      },
      status: "pending",
      verification: null,
      priority: "high",
      points: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }
  },

  // Rewards and Incentives
  rewards: {
    reward_001: {
      id: "reward_001",
      title: "Traffic Safety Champion Badge",
      description: "Digital badge for citizens who actively report traffic violations",
      type: "badge",
      category: "recognition",
      pointsCost: 100,
      availability: {
        available: true,
        totalQuantity: -1, // Unlimited
        claimed: 15
      },
      benefits: [
        "Digital certificate",
        "Recognition on leaderboard",
        "Priority support"
      ],
      image: "https://storage.googleapis.com/ipolice-65eeb.appspot.com/rewards/safety_badge.png",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    },
    reward_002: {
      id: "reward_002",
      title: "High-Visibility Safety Vest",
      description: "Professional safety vest for road safety volunteers",
      type: "physical",
      category: "safety_equipment",
      pointsCost: 500,
      availability: {
        available: true,
        totalQuantity: 50,
        claimed: 8
      },
      benefits: [
        "High-visibility safety vest",
        "Official iPolice branding",
        "Free home delivery"
      ],
      image: "https://storage.googleapis.com/ipolice-65eeb.appspot.com/rewards/safety_vest.png",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }
  },

  // User Activities and History
  activities: {
    activity_001: {
      id: "activity_001",
      userId: "user_002",
      type: "report_submitted",
      title: "Traffic Violation Reported",
      description: "Successfully submitted illegal parking violation report",
      points: 25,
      relatedId: "report_001",
      metadata: {
        reportType: "parking_violation",
        location: "MG Road Metro Station",
        severity: "medium"
      },
      createdAt: serverTimestamp()
    },
    activity_002: {
      id: "activity_002",
      userId: "user_002",
      type: "report_verified",
      title: "Report Verified - Points Awarded",
      description: "Your parking violation report has been verified. You earned 50 points!",
      points: 50,
      relatedId: "report_001",
      metadata: {
        verifiedBy: "user_001",
        totalPoints: 850,
        newLevel: 3
      },
      createdAt: serverTimestamp()
    }
  },

  // Real-time Data Nodes
  realtime: {
    // Live traffic reports
    liveReports: {
      active: {
        // Real-time active reports will be populated here
      },
      recent: {
        // Recently submitted reports
      }
    },
    
    // User sessions and presence
    userSessions: {
      // Track online users
    },
    
    // Live notifications
    notifications: {
      global: {
        notification_001: {
          id: "notification_001",
          type: "system",
          title: "iPolice System Update",
          message: "New features added to improve reporting experience",
          priority: "medium",
          targetAudience: "all",
          createdAt: serverTimestamp(),
          expiresAt: Date.now() + (7 * 24 * 60 * 60 * 1000) // 7 days
        }
      },
      user_specific: {
        // User-specific notifications will be created dynamically
      }
    },
    
    // System status and monitoring
    systemStatus: {
      status: "operational",
      version: "2.0.0",
      lastUpdated: serverTimestamp(),
      features: {
        reporting: "active",
        verification: "active",
        rewards: "active",
        notifications: "active"
      },
      statistics: {
        totalUsers: 2,
        totalReports: 2,
        totalRewards: 2,
        activeUsers: 2
      }
    }
  },

  // Configuration and Settings
  config: {
    app: {
      name: "iPolice TrafficGuardian",
      version: "2.0.0",
      supportedLanguages: ["en", "hi", "kn"],
      defaultLanguage: "en"
    },
    points: {
      reportSubmission: 25,
      reportVerification: 50,
      highPriorityReport: 75,
      levelUpBonus: 100
    },
    levels: {
      level1: { minPoints: 0, title: "Rookie Reporter" },
      level2: { minPoints: 200, title: "Active Citizen" },
      level3: { minPoints: 500, title: "Safety Advocate" },
      level4: { minPoints: 1000, title: "Traffic Guardian" },
      level5: { minPoints: 2000, title: "Safety Champion" }
    }
  }
};

// Automated Database Setup Function
async function createiPoliceDatabase() {
  try {
    console.log('🚀 Starting iPolice Database Creation...');
    console.log('📍 Database URL:', firebaseConfig.databaseURL);
    console.log('🏛️ Project:', firebaseConfig.projectId);

    console.log('\n📊 Creating comprehensive database structure...');

    // Set the complete database structure
    await set(ref(database), iPoliceDatabase);

    console.log('✅ iPolice Database created successfully!');
    console.log('\n📈 Database Structure Summary:');
    console.log(`   👥 Users: ${Object.keys(iPoliceDatabase.users).length} (Officers & Citizens)`);
    console.log(`   📋 Reports: ${Object.keys(iPoliceDatabase.reports).length} (Traffic Violations)`);
    console.log(`   🎁 Rewards: ${Object.keys(iPoliceDatabase.rewards).length} (Incentives & Badges)`);
    console.log(`   📱 Activities: ${Object.keys(iPoliceDatabase.activities).length} (User Actions)`);
    console.log(`   🔴 Real-time: Live data nodes configured`);
    console.log(`   ⚙️  Configuration: App settings and rules`);

    console.log('\n🎯 Key Features Enabled:');
    console.log('   ✅ Traffic violation reporting');
    console.log('   ✅ Officer verification system');
    console.log('   ✅ Points and rewards system');
    console.log('   ✅ Real-time notifications');
    console.log('   ✅ User activity tracking');
    console.log('   ✅ Multi-role support (Officers/Citizens)');

    console.log('\n🌐 Access your database at:');
    console.log('   Firebase Console: https://console.firebase.google.com/project/ipolice-65eeb/database');
    console.log('   Direct URL: https://ipolice-65eeb-default-rtdb.asia-southeast1.firebasedatabase.app/');

    return true;
  } catch (error) {
    console.error('❌ Database creation failed:', error);

    if (error.code === 'PERMISSION_DENIED') {
      console.log('\n💡 Permission Error - Please check:');
      console.log('1. Firebase Database Rules allow read/write access');
      console.log('2. Database is in test mode or rules are properly configured');
      console.log('3. API key has proper permissions');
    }

    throw error;
  }
}

// Test database connectivity
async function testDatabaseConnection() {
  try {
    console.log('🔍 Testing database connection...');

    // Test write
    const testRef = ref(database, 'connectionTest');
    await set(testRef, {
      timestamp: serverTimestamp(),
      status: 'connected',
      message: 'iPolice database connection successful'
    });

    console.log('✅ Database connection test passed');

    // Clean up test data
    await set(testRef, null);

    return true;
  } catch (error) {
    console.error('❌ Database connection test failed:', error);
    return false;
  }
}

// Main execution function
async function main() {
  console.log('🔥 iPolice TrafficGuardian Database Setup');
  console.log('=' .repeat(60));

  try {
    // Test connection first
    const connectionOk = await testDatabaseConnection();
    if (!connectionOk) {
      throw new Error('Database connection failed');
    }

    // Create the database
    await createiPoliceDatabase();

    console.log('\n🎉 iPolice Database Setup Completed Successfully!');
    console.log('🚀 Your TrafficGuardian app is now ready to use Firebase!');

    process.exit(0);
  } catch (error) {
    console.error('\n💥 Setup failed:', error.message);
    process.exit(1);
  }
}

// Run the setup
main().catch(console.error);

export { iPoliceDatabase, createiPoliceDatabase, testDatabaseConnection };
