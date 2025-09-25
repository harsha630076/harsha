#!/usr/bin/env node

import fs from 'fs-extra';
import path from 'path';
import { execSync } from 'child_process';

console.log('🚀 Building iPolice TrafficGuardian APK...\n');

try {
  // Step 1: Build the React app
  console.log('📦 Building React application...');
  execSync('cd client && npm run build', { stdio: 'inherit' });
  console.log('✅ React build completed successfully\n');

  // Step 2: Copy assets to Android using Capacitor
  console.log('📁 Copying web assets to Android...');
  execSync('npx cap copy android', { stdio: 'inherit' });
  console.log('✅ Assets copied successfully\n');

  // Step 3: Try to build APK with Gradle
  console.log('🔨 Building APK with Gradle...');
  try {
    execSync('cd android && gradlew.bat assembleDebug --no-daemon', { stdio: 'inherit' });
    
    // Check if APK was created
    const apkPath = path.join('android', 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
    if (fs.existsSync(apkPath)) {
      console.log('\n✅ APK Build Successful!');
      console.log(`📱 APK Location: ${apkPath}`);
      console.log('\n🎉 You can now install this APK on your Android device!');
    } else {
      console.log('\n❌ APK file not found after build');
    }
  } catch (gradleError) {
    console.log('\n⚠️  Gradle build failed. Trying alternative approach...');
    
    // Alternative: Try using the existing Cordova setup
    console.log('🔄 Attempting Cordova build...');
    
    // Create cordova directory structure
    const cordovaDir = 'cordova-app';
    const wwwDir = path.join(cordovaDir, 'www');
    
    if (!fs.existsSync(cordovaDir)) {
      fs.mkdirSync(cordovaDir, { recursive: true });
    }
    
    if (!fs.existsSync(wwwDir)) {
      fs.mkdirSync(wwwDir, { recursive: true });
    }
    
    // Copy built files to cordova www
    console.log('📋 Copying built files to Cordova...');
    fs.copySync('dist/public', wwwDir);
    
    // Copy cordova config
    fs.copySync('cordova-config.xml', path.join(cordovaDir, 'config.xml'));
    
    console.log('✅ Cordova setup completed');
    console.log('\n📝 Manual steps required:');
    console.log('1. Install Cordova CLI: npm install -g cordova');
    console.log('2. Navigate to cordova-app directory');
    console.log('3. Add Android platform: cordova platform add android');
    console.log('4. Build APK: cordova build android');
    console.log('\nAlternatively, open the android/ folder in Android Studio and build from there.');
  }

} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}
