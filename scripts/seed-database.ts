import { db } from "../server/db";
import { users, reports, rewards, activities } from "../shared/schema";

async function seedDatabase() {
  try {
    console.log("🌱 Starting database seeding...");

    // Create sample users
    const sampleUsers = [
      {
        username: "rajesh_kumar",
        password: "password123",
        name: "Rajesh Kumar",
        location: "Bangalore Central",
        profilePicture: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100",
        points: 1250,
        rank: 5,
        level: 3,
        pointsToNextLevel: 250,
      },
      {
        username: "priya_sharma",
        password: "password123",
        name: "Priya Sharma",
        location: "Mumbai Police Station",
        profilePicture: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=100&h=100",
        points: 2847,
        rank: 1,
        level: 6,
        pointsToNextLevel: 153,
      },
      {
        username: "arjun_patel",
        password: "password123",
        name: "Arjun Patel",
        location: "Delhi Traffic Police",
        profilePicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100",
        points: 2156,
        rank: 2,
        level: 5,
        pointsToNextLevel: 344,
      },
      {
        username: "kavita_singh",
        password: "password123",
        name: "Kavita Singh",
        location: "Bangalore Traffic",
        profilePicture: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100",
        points: 1923,
        rank: 3,
        level: 4,
        pointsToNextLevel: 577,
      },
    ];

    console.log("👥 Creating users...");
    const createdUsers = await db.insert(users).values(sampleUsers).returning();
    console.log(`✅ Created ${createdUsers.length} users`);

    // Create sample reports
    const sampleReports = [
      {
        userId: createdUsers[0].id,
        title: "Illegal Parking at Bus Stop",
        description: "Multiple vehicles parked at designated bus stop area, blocking public transport.",
        location: "MG Road Bus Stop, Bangalore",
        violationType: "Traffic Violation",
        status: "verified",
        points: 100,
        verifiedAt: new Date(),
      },
      {
        userId: createdUsers[0].id,
        title: "Broken Street Light",
        description: "Street light not working, creating safety hazard during night hours.",
        location: "Brigade Road, Bangalore",
        violationType: "Infrastructure Issue",
        status: "pending",
        points: 0,
      },
      {
        userId: createdUsers[1].id,
        title: "Speed Violation",
        description: "Vehicle exceeding speed limit in school zone during school hours.",
        location: "School Zone, Mumbai",
        violationType: "Traffic Violation",
        status: "verified",
        points: 150,
        verifiedAt: new Date(),
      },
    ];

    console.log("📝 Creating reports...");
    const createdReports = await db.insert(reports).values(sampleReports).returning();
    console.log(`✅ Created ${createdReports.length} reports`);

    // Create sample rewards
    const sampleRewards = [
      {
        name: "Coffee Voucher",
        description: "Free coffee at select outlets",
        pointsCost: 100,
        imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=300&h=200",
        category: "Food & Beverage",
      },
      {
        name: "Movie Ticket",
        description: "Free movie ticket for weekend shows",
        pointsCost: 300,
        imageUrl: "https://images.unsplash.com/photo-1489185078538-e78447e8c41d?auto=format&fit=crop&w=300&h=200",
        category: "Entertainment",
      },
      {
        name: "Police Station Visit",
        description: "Exclusive behind-the-scenes tour",
        pointsCost: 500,
        imageUrl: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=300&h=200",
        category: "Experience",
      },
      {
        name: "Safety Kit",
        description: "Personal safety kit with essential items",
        pointsCost: 750,
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=300&h=200",
        category: "Safety",
      },
    ];

    console.log("🎁 Creating rewards...");
    const createdRewards = await db.insert(rewards).values(sampleRewards).returning();
    console.log(`✅ Created ${createdRewards.length} rewards`);

    // Create sample activities
    const sampleActivities = [
      {
        userId: createdUsers[0].id,
        type: "report_verified",
        title: "Report Verified",
        description: 'Your report "Illegal Parking at Bus Stop" has been verified. You earned 100 points!',
        points: 100,
        metadata: JSON.stringify({ reportId: createdReports[0].id, location: "MG Road Bus Stop, Bangalore" }),
      },
      {
        userId: createdUsers[0].id,
        type: "report_submitted",
        title: "Report Submitted",
        description: 'Your report "Broken Street Light" has been submitted for review.',
        points: 0,
        metadata: JSON.stringify({ reportId: createdReports[1].id, location: "Brigade Road, Bangalore" }),
      },
      {
        userId: createdUsers[1].id,
        type: "report_verified",
        title: "Report Verified",
        description: 'Your report "Speed Violation" has been verified. You earned 150 points!',
        points: 150,
        metadata: JSON.stringify({ reportId: createdReports[2].id, location: "School Zone, Mumbai" }),
      },
    ];

    console.log("📊 Creating activities...");
    const createdActivities = await db.insert(activities).values(sampleActivities).returning();
    console.log(`✅ Created ${createdActivities.length} activities`);

    console.log("🎉 Database seeding completed successfully!");
    console.log(`
Summary:
- Users: ${createdUsers.length}
- Reports: ${createdReports.length}
- Rewards: ${createdRewards.length}
- Activities: ${createdActivities.length}
    `);

  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run the seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log("✅ Seeding completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("❌ Seeding failed:", error);
      process.exit(1);
    });
}

export { seedDatabase };