# Firebase Database Rules Fix

## Current Issue
Firebase Realtime Database is returning "Permission denied" errors because the default rules block all access.

## Required Action
You need to update your Firebase Database Rules in the Firebase Console:

### Steps:
1. Go to https://console.firebase.google.com
2. Select your project: `ipolice-4e6d1`
3. Navigate to: Database → Realtime Database → Rules
4. Replace the current rules with these **DEVELOPMENT** rules:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

### ⚠️ Important Security Note
These rules make your database public and should ONLY be used for development/testing.

### For Production Use These Rules Instead:
```json
{
  "rules": {
    "users": {
      ".read": true,
      ".write": true
    },
    "reports": {
      ".read": true,
      ".write": true
    },
    "rewards": {
      ".read": true,
      ".write": true
    },
    "activities": {
      ".read": true,
      ".write": true
    },
    "leaderboard": {
      ".read": true,
      ".write": true
    }
  }
}
```

## Alternative: Initialize Database with Sample Data
If you prefer, I can help you set up Firebase authentication and proper security rules, but for immediate testing, the open rules above will work.