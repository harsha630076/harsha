@echo off
echo Building iPolice TrafficGuardian APK...
echo.

echo Step 1: Building web assets...
cd client
call npm run build
if %errorlevel% neq 0 (
    echo Error: Failed to build web assets
    pause
    exit /b 1
)

echo Step 2: Copying assets to Android...
cd ..
call npx cap copy android
if %errorlevel% neq 0 (
    echo Error: Failed to copy assets
    pause
    exit /b 1
)

echo Step 3: Building APK with Gradle...
cd android
call gradlew.bat clean
call gradlew.bat assembleDebug --no-daemon --stacktrace

if exist "app\build\outputs\apk\debug\app-debug.apk" (
    echo.
    echo ✅ APK Build Successful!
    echo APK Location: android\app\build\outputs\apk\debug\app-debug.apk
    echo.
    echo You can install this APK on your Android device.
) else (
    echo.
    echo ❌ APK Build Failed!
    echo Check the error messages above.
)

echo.
pause
