import bcrypt from "bcrypt";
import { storage } from "./storage";

async function seed() {
  console.log("Seeding database...");

  try {
    // Hash password for all staff
    const hashedPassword = await bcrypt.hash("password123", 10);
    
    // Create sample staff members
    const staff1 = await storage.createStaff({
      name: "John Doe",
      email: "john.doe@mystay.com",
      password: hashedPassword,
      role: "front-desk",
      department: "front-desk",
      phone: "+1 (555) 100-0001",
    });

    const staff2 = await storage.createStaff({
      name: "Jane Smith",
      email: "jane.smith@mystay.com",
      password: hashedPassword,
      role: "housekeeping",
      department: "housekeeping",
      phone: "+1 (555) 100-0002",
    });

    const staff3 = await storage.createStaff({
      name: "Mike Roberts",
      email: "mike.roberts@mystay.com",
      password: hashedPassword,
      role: "maintenance",
      department: "maintenance",
      phone: "+1 (555) 100-0003",
    });

    console.log("Created staff members");

    // Create sample guests
    const guest1 = await storage.createGuest({
      name: "Alice Johnson",
      email: "alice@example.com",
      phone: "+1 (555) 200-0001",
      roomNumber: "305",
      reservationCode: "RES001",
      loyaltyTier: "gold",
      checkInDate: new Date(),
      checkOutDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    });

    const guest2 = await storage.createGuest({
      name: "Bob Wilson",
      email: "bob@example.com",
      phone: "+1 (555) 200-0002",
      roomNumber: "412",
      reservationCode: "RES002",
      loyaltyTier: "silver",
      checkInDate: new Date(),
      checkOutDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    });

    console.log("Created guests");

    // Create sample requests
    await storage.createRequest({
      type: "housekeeping",
      category: "towels",
      description: "Need extra towels and toiletries",
      priority: "normal",
      status: "new",
      guestId: guest1.id,
      roomNumber: guest1.roomNumber!,
    });

    await storage.createRequest({
      type: "maintenance",
      category: "ac",
      description: "Air conditioning not working properly",
      priority: "urgent",
      status: "assigned",
      guestId: guest2.id,
      roomNumber: guest2.roomNumber!,
      assignedToId: staff3.id,
    });

    console.log("Created service requests");

    // Create sample messages
    await storage.createMessage({
      conversationId: `guest-${guest1.id}`,
      senderType: "staff",
      senderId: staff1.id,
      senderName: "Front Desk",
      content: "Welcome to MyStay! How can we assist you today?",
    });

    await storage.createMessage({
      conversationId: `guest-${guest1.id}`,
      senderType: "guest",
      senderId: guest1.id,
      senderName: guest1.name,
      content: "Hi! Could I get some extra towels please?",
    });

    console.log("Created messages");

    // Create sample call logs
    await storage.createCallLog({
      guestId: guest1.id,
      guestName: guest1.name,
      roomNumber: guest1.roomNumber!,
      staffId: staff1.id,
      staffName: staff1.name,
      duration: 180,
      callType: "inbound",
      notes: "Guest requested wake-up call for tomorrow at 7 AM",
    });

    console.log("Created call logs");

    console.log("✅ Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

seed();
