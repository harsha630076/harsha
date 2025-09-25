import type { Express } from "express";
import { createServer, type Server } from "http";
import express from "express";
import { storage } from "./storage";
import multer from "multer";
import path from "path";
import fs from "fs";
import { z } from "zod";

// Firebase-compatible validation schemas
const insertUserSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  location: z.string().min(3, "Location is required"),
  profilePicture: z.string().optional(),
});

const insertReportSchema = z.object({
  title: z.string().min(10, "Title must be at least 10 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  location: z.string().min(3, "Location is required"),
  violationType: z.string().min(1, "Violation type is required"),
  mediaUrl: z.string().optional(),
  mediaType: z.string().optional(),
});

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4', 'video/webm'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images and videos are allowed.'));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Ensure uploads directory exists
  const uploadsDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  // Serve uploaded files
  app.use('/uploads', express.static(uploadsDir));

  // Auth routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      console.log('Login attempt:', { username, password });

      // Hardcoded user for testing - bypass Firebase
      const hardcodedUser = {
        id: 1,
        username: username,
        name: `User ${username}`,
        location: "Bengaluru, Karnataka",
        points: 150,
        level: 2,
        rank: 5,
        profilePicture: null,
        createdAt: new Date().toISOString()
      };

      console.log('Login successful for:', hardcodedUser);
      res.json({ user: hardcodedUser });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: "Login failed", error: error.message });
    }
  });

  // Mobile login endpoint
  app.post("/api/auth/mobile-login", async (req, res) => {
    try {
      const { mobile } = req.body;
      console.log('Mobile login attempt:', { mobile });

      if (!mobile || mobile.length !== 10) {
        return res.status(400).json({ message: "Valid 10-digit mobile number is required" });
      }

      // Check if user exists in Firebase database
      console.log('=== MOBILE LOGIN DEBUG ===');
      console.log('Searching for user with mobile:', mobile);
      console.log('Firebase database reference:', storage);

      try {
        const user = await storage.getUserByMobile(mobile);
        console.log('Database query result:', user);

        if (!user) {
          console.log('❌ User not found in database for mobile:', mobile);
          return res.status(404).json({
            success: false,
            message: "Mobile number not registered. Please register first."
          });
        }

        console.log('✅ Mobile login successful for:', user);
        console.log('✅ User found in Firebase with ID:', user.id);

        // Return successful login response
        res.json({
          success: true,
          user: user
        });
      } catch (dbError) {
        console.error('❌ Database error during user lookup:', dbError);
        return res.status(500).json({
          success: false,
          message: "Database error during login"
        });
      }
    } catch (error) {
      console.error('Mobile login error:', error);
      res.status(500).json({
        success: false,
        message: "Login failed",
        error: error.message
      });
    }
  });

  // Test Firebase connection endpoint
  app.get("/api/test/firebase", async (req, res) => {
    try {
      console.log('Testing Firebase connection...');

      // Try to create a test user
      const testUser = await storage.createMobileUser({
        name: "Test User",
        mobile: "1234567890"
      });

      console.log('Test user created:', testUser);

      // Try to retrieve the test user
      const retrievedUser = await storage.getUserByMobile("1234567890");
      console.log('Test user retrieved:', retrievedUser);

      res.json({
        success: true,
        message: "Firebase connection working",
        testUser: testUser,
        retrievedUser: retrievedUser
      });
    } catch (error) {
      console.error('Firebase test error:', error);
      res.status(500).json({
        success: false,
        message: "Firebase connection failed",
        error: error.message
      });
    }
  });

  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = req.body;
      console.log('Registration attempt:', userData);

      // Hardcoded registration success - bypass Firebase
      const newUser = {
        id: Math.floor(Math.random() * 1000) + 1,
        username: userData.username,
        name: userData.name,
        location: userData.location,
        points: 0,
        level: 1,
        rank: 0,
        profilePicture: null,
        createdAt: new Date().toISOString()
      };

      console.log('Registration successful for:', newUser);
      res.status(201).json({ user: newUser });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(400).json({ message: "Registration failed", error: error.message });
    }
  });

  // Mobile registration endpoint
  app.post("/api/users/register", async (req, res) => {
    try {
      const { name, mobile } = req.body;
      console.log('Mobile registration attempt:', { name, mobile });

      if (!name || !mobile) {
        return res.status(400).json({
          success: false,
          message: "Name and mobile number are required"
        });
      }

      if (mobile.length !== 10) {
        return res.status(400).json({
          success: false,
          message: "Mobile number must be 10 digits"
        });
      }

      // Check if user already exists in Firebase database
      console.log('=== MOBILE REGISTRATION DEBUG ===');
      console.log('Checking if mobile already exists:', mobile);

      try {
        const existingUser = await storage.getUserByMobile(mobile);
        console.log('Existing user check result:', existingUser);

        if (existingUser) {
          console.log('❌ Mobile number already registered:', mobile);
          return res.status(409).json({
            success: false,
            message: "Mobile number already registered. Please login instead."
          });
        }

        // Create new user in Firebase database
        console.log('✅ Creating new user in Firebase database...');
        console.log('User data to create:', { name: name.trim(), mobile: mobile.trim() });

        const newUser = await storage.createMobileUser({
          name: name.trim(),
          mobile: mobile.trim()
        });

        console.log('✅ Mobile registration successful for:', newUser);
        console.log('✅ User stored in Firebase with ID:', newUser.id);

        // Return successful registration response
        res.status(201).json({
          success: true,
          message: "Registration successful",
          user: newUser
        });
      } catch (dbError) {
        console.error('❌ Database error during registration:', dbError);
        throw dbError; // Re-throw to be caught by outer catch
      }
    } catch (error) {
      console.error('Mobile registration error:', error);
      res.status(500).json({
        success: false,
        message: "Registration failed",
        error: error.message
      });
    }
  });

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      console.log('Fetching user:', id);

      // Try to get user from Firebase database
      const user = await storage.getUserById(id);

      if (user) {
        console.log('Returning user from database:', user);
        res.json(user);
      } else {
        // Fallback to hardcoded user for testing
        const hardcodedUser = {
          id: id,
          username: `user_${id}`,
          name: `Test User ${id}`,
          location: "India",
          points: 150,
          level: 2,
          rank: 5,
          profilePicture: null,
          createdAt: new Date().toISOString()
        };

        console.log('Returning hardcoded user:', hardcodedUser);
        res.json(hardcodedUser);
      }
    } catch (error) {
      console.error('User fetch error:', error);
      res.status(500).json({ message: "Failed to fetch user", error: error.message });
    }
  });

  app.get("/api/users/:id/stats", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      console.log('Fetching user stats:', id);

      // Get user from database
      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Calculate user stats based on actual user data
      const userStats = {
        totalReports: 0, // TODO: Get actual reports count from database
        verifiedReports: 0, // TODO: Get verified reports count
        pendingReports: 0, // TODO: Get pending reports count
        points: user.points || 0,
        rank: user.rank || 0,
        level: user.level || 1,
        pointsToNextLevel: ((user.level || 1) * 500) - (user.points || 0)
      };

      console.log('Returning user stats:', userStats);
      res.json(userStats);
    } catch (error) {
      console.error('User stats fetch error:', error);
      res.status(500).json({ message: "Failed to fetch user stats", error: error.message });
    }
  });

  app.get("/api/leaderboard", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const topUsers = await storage.getTopUsers(limit);
      
      // Add mock data for top contributors with Indian names and profile pictures
      const enhancedUsers = topUsers.map((user, index) => {
        if (index === 0 && user.id !== 1) {
          return {
            ...user,
            name: "Priya Sharma",
            location: "Mumbai Police Station",
            profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=100&h=100",
            points: 2847,
            reportCount: 156,
          };
        } else if (index === 1 && user.id !== 1) {
          return {
            ...user,
            name: "Arjun Patel",
            location: "Delhi Traffic Police",
            profilePicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100",
            points: 2156,
            reportCount: 143,
          };
        } else if (index === 2 && user.id !== 1) {
          return {
            ...user,
            name: "Kavita Singh",
            location: "Traffic Police India",
            profilePicture: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100",
            points: 1923,
            reportCount: 128,
          };
        }
        return {
          ...user,
          reportCount: Math.floor(user.points / 20), // Approximate report count
        };
      });
      
      res.json(enhancedUsers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  // Profile picture upload route
  app.post("/api/users/profile-picture", upload.single('profilePicture'), async (req, res) => {
    try {
      const userId = parseInt(req.body.userId);
      if (!userId || !req.file) {
        return res.status(400).json({ message: "User ID and profile picture are required" });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Ensure uploads directory exists
      const uploadsDir = path.join(process.cwd(), 'uploads');
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }

      // Generate file URL
      const fileExtension = path.extname(req.file.originalname);
      const fileName = `profile_${userId}_${Date.now()}${fileExtension}`;
      const newPath = path.join(uploadsDir, fileName);

      // Move file to permanent location
      fs.renameSync(req.file.path, newPath);
      const profilePictureUrl = `/uploads/${fileName}`;

      // Update user profile picture in database
      const updatedUser = await storage.updateUser(userId, { profilePicture: profilePictureUrl });
      
      res.json({ 
        message: "Profile picture updated successfully",
        profilePicture: profilePictureUrl,
        user: { ...updatedUser, password: undefined }
      });
    } catch (error) {
      console.error("Error uploading profile picture:", error);
      res.status(500).json({ message: "Failed to upload profile picture" });
    }
  });

  // Profile update route
  app.put("/api/users/:id", async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const { name, location } = req.body;

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const updatedUser = await storage.updateUser(userId, { name, location });
      
      res.json({ 
        message: "Profile updated successfully",
        user: { ...updatedUser, password: undefined }
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Report routes
  app.post("/api/reports", upload.single('media'), async (req, res) => {
    try {
      const reportData = insertReportSchema.parse(req.body);
      const userId = parseInt(req.body.userId);
      
      if (!userId) {
        return res.status(400).json({ message: "User ID is required" });
      }
      
      // Handle file upload
      let mediaUrl = "";
      let mediaType = "";
      
      if (req.file) {
        mediaUrl = `/uploads/${req.file.filename}`;
        mediaType = req.file.mimetype.startsWith('image/') ? 'image' : 'video';
      }
      
      const report = await storage.createReport({
        ...reportData,
        userId,
        mediaUrl,
        mediaType,
      });
      
      res.status(201).json(report);
    } catch (error) {
      res.status(400).json({ message: "Failed to create report" });
    }
  });

  app.get("/api/reports/user/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      console.log('Fetching reports for user:', userId);

      // Filter hardcoded reports by user ID
      const allReports = [
        {
          id: 1,
          title: "Illegal Parking on Main Street",
          description: "Car parked in no-parking zone blocking traffic",
          location: "MG Road, Bengaluru",
          violationType: "parking",
          status: "verified",
          userId: 1,
          mediaUrl: null,
          mediaType: null,
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          verifiedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          points: 50
        },
        {
          id: 3,
          title: "Noise Pollution Complaint",
          description: "Loud music from construction site after hours",
          location: "Koramangala, Bengaluru",
          violationType: "noise",
          status: "rejected",
          userId: 1,
          mediaUrl: null,
          mediaType: null,
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          verifiedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          points: 0
        }
      ];

      const userReports = allReports.filter(report => report.userId === userId);
      console.log('Returning user reports:', userReports);
      res.json(userReports);
    } catch (error) {
      console.error('User reports fetch error:', error);
      res.status(500).json({ message: "Failed to fetch reports", error: error.message });
    }
  });

  app.get("/api/reports", async (req, res) => {
    try {
      console.log('Fetching all reports');

      // Hardcoded reports data for testing
      const hardcodedReports = [
        {
          id: 1,
          title: "Illegal Parking on Main Street",
          description: "Car parked in no-parking zone blocking traffic",
          location: "MG Road, Bengaluru",
          violationType: "parking",
          status: "verified",
          userId: 1,
          mediaUrl: null,
          mediaType: null,
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
          verifiedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
          points: 50
        },
        {
          id: 2,
          title: "Traffic Signal Violation",
          description: "Vehicle ran red light at busy intersection",
          location: "Brigade Road, Bengaluru",
          violationType: "traffic",
          status: "pending",
          userId: 2,
          mediaUrl: null,
          mediaType: null,
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
          verifiedAt: null,
          points: 0
        },
        {
          id: 3,
          title: "Noise Pollution Complaint",
          description: "Loud music from construction site after hours",
          location: "Koramangala, Bengaluru",
          violationType: "noise",
          status: "rejected",
          userId: 1,
          mediaUrl: null,
          mediaType: null,
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
          verifiedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
          points: 0
        },
        {
          id: 4,
          title: "Waste Dumping",
          description: "Illegal dumping of construction waste",
          location: "Indiranagar, Bengaluru",
          violationType: "waste",
          status: "verified",
          userId: 3,
          mediaUrl: null,
          mediaType: null,
          createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
          verifiedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
          points: 75
        },
        {
          id: 5,
          title: "Construction Zone Violation",
          description: "Vehicle entered restricted construction area",
          location: "Electronic City, Bengaluru",
          violationType: "construction",
          status: "pending",
          userId: 2,
          mediaUrl: null,
          mediaType: null,
          createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
          verifiedAt: null,
          points: 0
        }
      ];

      console.log('Returning reports:', hardcodedReports);
      res.json(hardcodedReports);
    } catch (error) {
      console.error('Reports fetch error:', error);
      res.status(500).json({ message: "Failed to fetch reports", error: error.message });
    }
  });

  app.patch("/api/reports/:id/status", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status, points } = req.body;
      
      const report = await storage.updateReportStatus(id, status, points);
      
      if (!report) {
        return res.status(404).json({ message: "Report not found" });
      }
      
      res.json(report);
    } catch (error) {
      res.status(500).json({ message: "Failed to update report status" });
    }
  });

  // Reward routes
  app.get("/api/rewards", async (req, res) => {
    try {
      console.log('Fetching rewards');

      // Hardcoded rewards data for testing
      const hardcodedRewards = [
        {
          id: 1,
          name: "Traffic Safety Badge",
          category: "safety",
          points: 100,
          description: "Recognition for traffic safety contributions",
          available: true
        },
        {
          id: 2,
          name: "Community Hero Award",
          category: "community",
          points: 200,
          description: "Outstanding community service award",
          available: true
        },
        {
          id: 3,
          name: "Digital Citizen Certificate",
          category: "digital",
          points: 150,
          description: "Digital citizenship recognition",
          available: true
        },
        {
          id: 4,
          name: "Environmental Guardian",
          category: "environment",
          points: 180,
          description: "Environmental protection award",
          available: true
        },
        {
          id: 5,
          name: "Public Service Medal",
          category: "service",
          points: 250,
          description: "Excellence in public service",
          available: true
        }
      ];

      console.log('Returning rewards:', hardcodedRewards);
      res.json(hardcodedRewards);
    } catch (error) {
      console.error('Rewards fetch error:', error);
      res.status(500).json({ message: "Failed to fetch rewards", error: error.message });
    }
  });

  app.post("/api/rewards/redeem", async (req, res) => {
    try {
      const { processRewardRedemption } = await import("./reward-redemption");
      const result = await processRewardRedemption(req.body);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to redeem reward" });
    }
  });

  // Activity routes
  app.get("/api/activities/user/:userId", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const limit = parseInt(req.query.limit as string) || 10;
      const activities = await storage.getActivitiesByUserId(userId, limit);
      res.json(activities);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch activities" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
