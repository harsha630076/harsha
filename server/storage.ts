import { 
  users, reports, rewards, activities,
  type User, type InsertUser,
  type Report, type InsertReport,
  type Reward, type InsertReward,
  type Activity, type InsertActivity
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, updates: Partial<Omit<User, 'id'>>): Promise<User | undefined>;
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

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: number, updates: Partial<Omit<User, 'id'>>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async updateUserPoints(id: number, points: number): Promise<User | undefined> {
    const level = Math.floor(points / 500) + 1;
    const pointsToNextLevel = (level * 500) - points;
    
    const [user] = await db
      .update(users)
      .set({ 
        points, 
        level, 
        pointsToNextLevel 
      })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async updateUserRank(id: number, rank: number): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ rank })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async getTopUsers(limit: number): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .orderBy(desc(users.points))
      .limit(limit);
  }

  async createReport(reportData: InsertReport & { userId: number }): Promise<Report> {
    const [report] = await db
      .insert(reports)
      .values(reportData)
      .returning();
    
    // Create activity for report submission
    await this.createActivity({
      userId: reportData.userId,
      type: "report_submitted",
      title: "Report Submitted",
      description: `Your report "${reportData.title}" has been submitted for review.`,
      points: 0,
      metadata: JSON.stringify({ reportId: report.id, location: reportData.location }),
    });
    
    return report;
  }

  async getReportsByUserId(userId: number): Promise<Report[]> {
    return await db
      .select()
      .from(reports)
      .where(eq(reports.userId, userId))
      .orderBy(desc(reports.createdAt));
  }

  async getReport(id: number): Promise<Report | undefined> {
    const [report] = await db.select().from(reports).where(eq(reports.id, id));
    return report || undefined;
  }

  async updateReportStatus(id: number, status: string, points?: number): Promise<Report | undefined> {
    const updateData: any = { status };
    if (points) updateData.points = points;
    if (status === "verified") updateData.verifiedAt = new Date();
    
    const [report] = await db
      .update(reports)
      .set(updateData)
      .where(eq(reports.id, id))
      .returning();
    
    // Update user points if verified
    if (status === "verified" && points && report) {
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
    
    return report || undefined;
  }

  async getAllReports(): Promise<Report[]> {
    return await db
      .select()
      .from(reports)
      .orderBy(desc(reports.createdAt));
  }

  async getAllRewards(): Promise<Reward[]> {
    return await db
      .select()
      .from(rewards)
      .where(eq(rewards.available, true))
      .orderBy(rewards.pointsCost);
  }

  async getReward(id: number): Promise<Reward | undefined> {
    const [reward] = await db.select().from(rewards).where(eq(rewards.id, id));
    return reward || undefined;
  }

  async createActivity(activityData: InsertActivity & { userId: number }): Promise<Activity> {
    const [activity] = await db
      .insert(activities)
      .values(activityData)
      .returning();
    return activity;
  }

  async getActivitiesByUserId(userId: number, limit: number = 10): Promise<Activity[]> {
    return await db
      .select()
      .from(activities)
      .where(eq(activities.userId, userId))
      .orderBy(desc(activities.createdAt))
      .limit(limit);
  }
}

import { FirebaseStorage } from './firebase-storage';

export const storage = new FirebaseStorage();
