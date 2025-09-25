import { initializeApp } from 'firebase/app';
import { getDatabase, ref, get, set, push, serverTimestamp } from 'firebase/database';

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

async function testFirebaseConnection() {
  console.log('🔍 Testing Firebase Realtime Database Connection...');
  console.log('📍 Database URL:', firebaseConfig.databaseURL);
  console.log('🔑 Project ID:', firebaseConfig.projectId);
  
  try {
    // Test 1: Check connection status
    console.log('\n1️⃣ Testing connection status...');
    const connectedRef = ref(database, '.info/connected');
    const connectedSnapshot = await get(connectedRef);
    console.log('   Connection status:', connectedSnapshot.val() ? '✅ Connected' : '⚠️ Disconnected');

    // Test 2: Test write operation
    console.log('\n2️⃣ Testing write operation...');
    const testRef = ref(database, 'test');
    const testData = {
      message: 'Hello from TrafficGuardian!',
      timestamp: serverTimestamp(),
      testId: Date.now()
    };
    await set(testRef, testData);
    console.log('   ✅ Write operation successful');

    // Test 3: Test read operation
    console.log('\n3️⃣ Testing read operation...');
    const readSnapshot = await get(testRef);
    if (readSnapshot.exists()) {
      const data = readSnapshot.val();
      console.log('   ✅ Read operation successful');
      console.log('   📄 Data retrieved:', data.message);
    } else {
      console.log('   ❌ No data found');
    }

    // Test 4: Test push operation (for creating new records)
    console.log('\n4️⃣ Testing push operation...');
    const pushRef = ref(database, 'testPush');
    const newRef = push(pushRef);
    await set(newRef, {
      message: 'Push test successful',
      timestamp: serverTimestamp(),
      key: newRef.key
    });
    console.log('   ✅ Push operation successful');
    console.log('   🔑 Generated key:', newRef.key);

    // Test 5: Check if we can read existing data structure
    console.log('\n5️⃣ Checking existing data structure...');
    const rootRef = ref(database);
    const rootSnapshot = await get(rootRef);
    
    if (rootSnapshot.exists()) {
      const data = rootSnapshot.val();
      const keys = Object.keys(data);
      console.log('   ✅ Database contains data');
      console.log('   📊 Root level keys:', keys);
      
      // Check for TrafficGuardian specific tables
      const expectedTables = ['users', 'reports', 'rewards', 'activities'];
      const existingTables = expectedTables.filter(table => keys.includes(table));
      
      if (existingTables.length > 0) {
        console.log('   🎯 TrafficGuardian tables found:', existingTables);
      } else {
        console.log('   📝 No TrafficGuardian tables found - database needs setup');
      }
    } else {
      console.log('   📝 Database is empty - needs initial setup');
    }

    // Clean up test data
    console.log('\n🧹 Cleaning up test data...');
    await set(testRef, null);
    await set(pushRef, null);
    console.log('   ✅ Test data cleaned up');

    console.log('\n🎉 All Firebase tests passed successfully!');
    console.log('🚀 Your Firebase Realtime Database is ready for TrafficGuardian!');
    
    return true;

  } catch (error) {
    console.error('\n❌ Firebase connection test failed:', error);
    
    // Provide helpful error messages
    if (error.code === 'PERMISSION_DENIED') {
      console.log('\n💡 Troubleshooting tips:');
      console.log('   1. Check Firebase Database Rules');
      console.log('   2. Ensure database is in test mode or rules allow read/write');
      console.log('   3. Verify the database URL is correct');
    } else if (error.code === 'NETWORK_ERROR') {
      console.log('\n💡 Network issue detected:');
      console.log('   1. Check your internet connection');
      console.log('   2. Verify the database URL is accessible');
    }
    
    return false;
  }
}

// Function to display Firebase configuration (without sensitive data)
function displayConfig() {
  console.log('\n📋 Firebase Configuration:');
  console.log('   Project ID:', firebaseConfig.projectId);
  console.log('   Auth Domain:', firebaseConfig.authDomain);
  console.log('   Database URL:', firebaseConfig.databaseURL);
  console.log('   Storage Bucket:', firebaseConfig.storageBucket);
  console.log('   App ID:', firebaseConfig.appId);
  console.log('   API Key:', firebaseConfig.apiKey.substring(0, 10) + '...');
}

// Main execution
async function main() {
  console.log('🔥 Firebase Realtime Database Connection Test');
  console.log('=' .repeat(50));
  
  displayConfig();
  
  const success = await testFirebaseConnection();
  
  if (success) {
    console.log('\n✅ Connection test completed successfully!');
    console.log('🚀 You can now run the database setup script.');
    process.exit(0);
  } else {
    console.log('\n❌ Connection test failed!');
    console.log('🔧 Please check your Firebase configuration and try again.');
    process.exit(1);
  }
}

// Run the test
main().catch(console.error);

export { testFirebaseConnection, displayConfig };
