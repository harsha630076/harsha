#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Starting APK build process for iPolice Bengaluru...');

// Step 1: Build the React app
console.log('📦 Building React application...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ React build completed successfully');
} catch (error) {
  console.error('❌ React build failed:', error.message);
  process.exit(1);
}

// Step 2: Setup Cordova directory structure
console.log('📁 Setting up Cordova directory structure...');
const cordovaDir = path.join(__dirname, 'cordova-app');
const wwwDir = path.join(cordovaDir, 'www');

// Create cordova app structure
if (!fs.existsSync(cordovaDir)) {
  fs.mkdirSync(cordovaDir, { recursive: true });
}

if (!fs.existsSync(wwwDir)) {
  fs.mkdirSync(wwwDir, { recursive: true });
}

// Step 3: Copy built React app to Cordova www directory
console.log('📋 Copying React build to Cordova www directory...');
try {
  execSync(`cp -r dist/public/* ${wwwDir}/`, { stdio: 'inherit' });
  console.log('✅ Files copied successfully');
} catch (error) {
  console.error('❌ File copy failed:', error.message);
  process.exit(1);
}

// Step 4: Copy Cordova config
console.log('⚙️ Setting up Cordova configuration...');
const configSource = path.join(__dirname, 'cordova-config.xml');
const configDest = path.join(cordovaDir, 'config.xml');

if (fs.existsSync(configSource)) {
  fs.copyFileSync(configSource, configDest);
  console.log('✅ Cordova config.xml copied');
} else {
  console.error('❌ cordova-config.xml not found');
  process.exit(1);
}

// Step 5: Create mobile-specific modifications
console.log('📱 Creating mobile-specific modifications...');

// Update index.html for mobile
const indexPath = path.join(wwwDir, 'index.html');
if (fs.existsSync(indexPath)) {
  let indexContent = fs.readFileSync(indexPath, 'utf8');
  
  // Add mobile meta tags and Cordova script
  const mobileMetaTags = `
    <meta name="format-detection" content="telephone=no">
    <meta name="msapplication-tap-highlight" content="no">
    <meta name="viewport" content="initial-scale=1, width=device-width, height=device-height, viewport-fit=cover">
    <meta http-equiv="Content-Security-Policy" content="default-src * 'unsafe-inline' 'unsafe-eval' data: gap: content:">
    <script type="text/javascript" src="cordova.js"></script>
  `;
  
  indexContent = indexContent.replace('</head>', mobileMetaTags + '</head>');
  
  // Add device ready event
  const deviceReadyScript = `
    <script>
      document.addEventListener('deviceready', function() {
        console.log('Cordova device ready');
        // Initialize mobile-specific features
        if (window.StatusBar) {
          window.StatusBar.styleDefault();
        }
      }, false);
    </script>
  `;
  
  indexContent = indexContent.replace('</body>', deviceReadyScript + '</body>');
  
  fs.writeFileSync(indexPath, indexContent);
  console.log('✅ Mobile modifications applied to index.html');
}

// Step 6: Generate build instructions
const buildInstructions = `
# APK Build Instructions for iPolice Bengaluru

## Prerequisites
1. Install Node.js (v16 or higher)
2. Install Cordova CLI: npm install -g cordova
3. Install Android Studio and Android SDK
4. Set ANDROID_HOME environment variable

## Build Steps

### 1. Initialize Cordova Project
cd cordova-app
cordova platform add android

### 2. Install Cordova Plugins
cordova plugin add cordova-plugin-whitelist
cordova plugin add cordova-plugin-camera
cordova plugin add cordova-plugin-file
cordova plugin add cordova-plugin-geolocation
cordova plugin add cordova-plugin-device
cordova plugin add cordova-plugin-splashscreen
cordova plugin add cordova-plugin-statusbar
cordova plugin add cordova-plugin-network-information
cordova plugin add cordova-plugin-vibration

### 3. Build APK
# Debug build
cordova build android

# Release build (requires keystore)
cordova build android --release

### 4. Generated APK Location
Debug APK: cordova-app/platforms/android/app/build/outputs/apk/debug/app-debug.apk
Release APK: cordova-app/platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk

## Firebase Configuration
The app is already configured with Firebase Realtime Database.
Make sure your Firebase configuration is properly set in the environment variables.

## Testing
1. Install the APK on Android device
2. Grant camera and location permissions
3. Test all features: reporting, camera, rewards, profile

## Troubleshooting
- If camera doesn't work, ensure permissions are granted in device settings
- If location fails, enable GPS and grant location permissions
- For network issues, check Firebase configuration and internet connectivity
`;

fs.writeFileSync(path.join(__dirname, 'APK_BUILD_INSTRUCTIONS.md'), buildInstructions);
console.log('✅ Build instructions created');

console.log(`
🎉 APK build preparation completed!

Next steps:
1. cd cordova-app
2. cordova platform add android
3. cordova build android

The APK will be generated in:
cordova-app/platforms/android/app/build/outputs/apk/debug/app-debug.apk

For detailed instructions, see APK_BUILD_INSTRUCTIONS.md
`);