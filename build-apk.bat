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

echo Step 3: Building APK...
cd android
call gradlew.bat assembleDebug
if %errorlevel% neq 0 (
    echo Error: Failed to build APK
    echo.
    echo Trying alternative build method...
    call gradlew.bat clean
    call gradlew.bat assembleDebug --stacktrace
)

echo.
echo Build completed!
echo APK location: android\app\build\outputs\apk\debug\app-debug.apk
echo.
pause
