import { 
  users, reports, rewards, activities,
  type User, type InsertUser,
  type Report, type InsertReport,
  type Reward, type InsertReward,
  type Activity, type InsertActivity
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPoints(id: number, points: number): Promise<User | undefined>;
  updateUserRank(id: number, rank: number): Promise<User | undefined>;
  getTopUsers(limit: number): Promise<User[]>;
  
  // Report operations
  createReport(report: InsertReport & { userId: number }): Promise<Report>;
  getReportsByUserId(userId: number): Promise<Report[]>;
  getReport(id: number): Promise<Report | undefined>;
  updateReportStatus(id: number, status: string, points?: number): Promise<Report | undefined>;
  getAllReports(): Promise<Report[]>;
  
  // Reward operations
  getAllRewards(): Promise<Reward[]>;
  getReward(id: number): Promise<Reward | undefined>;
  
  // Activity operations
  createActivity(activity: InsertActivity & { userId: number }): Promise<Activity>;
  getActivitiesByUserId(userId: number, limit?: number): Promise<Activity[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private reports: Map<number, Report>;
  private rewards: Map<number, Reward>;
  private activities: Map<number, Activity>;
  private currentUserId: number;
  private currentReportId: number;
  private currentRewardId: number;
  private currentActivityId: number;

  constructor() {
    this.users = new Map();
    this.reports = new Map();
    this.rewards = new Map();
    this.activities = new Map();
    this.currentUserId = 1;
    this.currentReportId = 1;
    this.currentRewardId = 1;
    this.currentActivityId = 1;
    
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create sample user
    const sampleUser: User = {
      id: 1,
      username: "rajesh.kumar",
      password: "password123",
      name: "Rajesh Kumar",
      location: "Mumbai, Maharashtra",
      profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      points: 1247,
      rank: 23,
      level: 5,
      pointsToNextLevel: 253,
    };
    this.users.set(1, sampleUser);
    this.currentUserId = 2;

    // Create sample rewards
    const sampleRewards: Reward[] = [
      {
        id: 1,
        name: "Smartphone",
        description: "Latest Android smartphone",
        pointsCost: 500,
        imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=150&h=100",
        category: "Electronics",
        available: true,
      },
      {
        id: 2,
        name: "Gift Voucher",
        description: "₹1000 shopping voucher",
        pointsCost: 200,
        imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=150&h=100",
        category: "Vouchers",
        available: true,
      },
      {
        id: 3,
        name: "Headphones",
        description: "Wireless noise-cancelling headphones",
        pointsCost: 300,
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&h=100",
        category: "Electronics",
        available: true,
      },
      {
        id: 4,
        name: "Books",
        description: "Educational book collection",
        pointsCost: 100,
        imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=150&h=100",
        category: "Education",
        available: true,
      },
    ];
    
    sampleRewards.forEach(reward => {
      this.rewards.set(reward.id, reward);
    });
    this.currentRewardId = 5;

    // Create sample reports
    const sampleReports: Report[] = [
      {
        id: 1,
        userId: 1,
        title: "Illegal Parking",
        description: "Vehicle parked in no-parking zone",
        location: "Bandra West, Mumbai",
        violationType: "parking",
        status: "verified",
        mediaUrl: "",
        mediaType: "image",
        points: 25,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        verifiedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      },
      {
        id: 2,
        userId: 1,
        title: "Signal Jump",
        description: "Vehicle jumped red signal",
        location: "Andheri East, Mumbai",
        violationType: "signal",
        status: "pending",
        mediaUrl: "",
        mediaType: "video",
        points: 0,
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
        verifiedAt: null,
      },
    ];
    
    sampleReports.forEach(report => {
      this.reports.set(report.id, report);
    });
    this.currentReportId = 3;

    // Create sample activities
    const sampleActivities: Activity[] = [
      {
        id: 1,
        userId: 1,
        type: "report_verified",
        title: "Report Verified",
        description: "Your traffic violation report #TR1247 has been verified. You earned 25 points!",
        points: 25,
        metadata: JSON.stringify({ reportId: 1, location: "Bandra West, Mumbai" }),
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        id: 2,
        userId: 1,
        type: "report_submitted",
        title: "Report Under Review",
        description: "Your report #TR1246 is being reviewed by traffic authorities.",
        points: 0,
        metadata: JSON.stringify({ reportId: 2, location: "Andheri East, Mumbai" }),
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      },
      {
        id: 3,
        userId: 1,
        type: "rank_achieved",
        title: "Rank Achievement",
        description: "Congratulations! You've reached rank #23 in Mumbai leaderboard.",
        points: 0,
        metadata: JSON.stringify({ rank: 23, region: "Mumbai" }),
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      },
    ];
    
    sampleActivities.forEach(activity => {
      this.activities.set(activity.id, activity);
    });
    this.currentActivityId = 4;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { 
      ...insertUser, 
      id, 
      points: 0, 
      rank: 0, 
      level: 1, 
      pointsToNextLevel: 500,
      profilePicture: insertUser.profilePicture || null
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserPoints(id: number, points: number): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    user.points = points;
    // Update level based on points
    user.level = Math.floor(points / 500) + 1;
    user.pointsToNextLevel = (user.level * 500) - points;
    
    this.users.set(id, user);
    return user;
  }

  async updateUserRank(id: number, rank: number): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    user.rank = rank;
    this.users.set(id, user);
    return user;
  }

  async getTopUsers(limit: number): Promise<User[]> {
    return Array.from(this.users.values())
      .sort((a, b) => b.points - a.points)
      .slice(0, limit);
  }

  async createReport(reportData: InsertReport & { userId: number }): Promise<Report> {
    const id = this.currentReportId++;
    const report: Report = {
      ...reportData,
      id,
      status: "pending",
      points: 0,
      createdAt: new Date(),
      verifiedAt: null,
      mediaUrl: reportData.mediaUrl || null,
      mediaType: reportData.mediaType || null,
    };
    this.reports.set(id, report);
    
    // Create activity for report submission
    await this.createActivity({
      userId: reportData.userId,
      type: "report_submitted",
      title: "Report Submitted",
      description: `Your report "${reportData.title}" has been submitted for review.`,
      points: 0,
      metadata: JSON.stringify({ reportId: id, location: reportData.location }),
    });
    
    return report;
  }

  async getReportsByUserId(userId: number): Promise<Report[]> {
    return Array.from(this.reports.values())
      .filter(report => report.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getReport(id: number): Promise<Report | undefined> {
    return this.reports.get(id);
  }

  async updateReportStatus(id: number, status: string, points?: number): Promise<Report | undefined> {
    const report = this.reports.get(id);
    if (!report) return undefined;
    
    report.status = status;
    if (points) report.points = points;
    if (status === "verified") report.verifiedAt = new Date();
    
    this.reports.set(id, report);
    
    // Update user points if verified
    if (status === "verified" && points) {
      const user = await this.getUser(report.userId);
      if (user) {
        await this.updateUserPoints(user.id, user.points + points);
        
        // Create activity for verification
        await this.createActivity({
          userId: report.userId,
          type: "report_verified",
          title: "Report Verified",
          description: `Your report "${report.title}" has been verified. You earned ${points} points!`,
          points,
          metadata: JSON.stringify({ reportId: id, location: report.location }),
        });
      }
    }
    
    return report;
  }

  async getAllReports(): Promise<Report[]> {
    return Array.from(this.reports.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAllRewards(): Promise<Reward[]> {
    return Array.from(this.rewards.values())
      .filter(reward => reward.available)
      .sort((a, b) => a.pointsCost - b.pointsCost);
  }

  async getReward(id: number): Promise<Reward | undefined> {
    return this.rewards.get(id);
  }

  async createActivity(activityData: InsertActivity & { userId: number }): Promise<Activity> {
    const id = this.currentActivityId++;
    const activity: Activity = {
      ...activityData,
      id,
      createdAt: new Date(),
      points: activityData.points || 0,
      metadata: activityData.metadata || null,
    };
    this.activities.set(id, activity);
    return activity;
  }

  async getActivitiesByUserId(userId: number, limit: number = 10): Promise<Activity[]> {
    return Array.from(this.activities.values())
      .filter(activity => activity.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
