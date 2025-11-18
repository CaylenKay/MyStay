import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";
import {
  guests,
  staff,
  requests,
  orders,
  messages,
  callLogs,
  guestForms,
  notifications,
  type Guest,
  type InsertGuest,
  type Staff,
  type InsertStaff,
  type Request,
  type InsertRequest,
  type Order,
  type InsertOrder,
  type Message,
  type InsertMessage,
  type CallLog,
  type InsertCallLog,
  type GuestForm,
  type InsertGuestForm,
  type Notification,
  type InsertNotification,
} from "@shared/schema";

export interface IStorage {
  // Guest operations
  getGuest(id: string): Promise<Guest | undefined>;
  getGuestByEmail(email: string): Promise<Guest | undefined>;
  createGuest(guest: InsertGuest): Promise<Guest>;
  
  // Staff operations
  getStaff(id: string): Promise<Staff | undefined>;
  getStaffByEmail(email: string): Promise<Staff | undefined>;
  createStaff(staff: InsertStaff): Promise<Staff>;
  getAllStaff(): Promise<Staff[]>;
  
  // Request operations
  getRequest(id: string): Promise<Request | undefined>;
  getAllRequests(): Promise<Request[]>;
  getRequestsByGuest(guestId: string): Promise<Request[]>;
  getRequestsByStatus(status: string): Promise<Request[]>;
  createRequest(request: InsertRequest): Promise<Request>;
  updateRequest(id: string, updates: Partial<InsertRequest>): Promise<Request | undefined>;
  
  // Order operations
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByGuest(guestId: string): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, updates: Partial<InsertOrder>): Promise<Order | undefined>;
  
  // Message operations
  getMessage(id: string): Promise<Message | undefined>;
  getMessagesByConversation(conversationId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessageAsRead(id: string): Promise<void>;
  
  // Call log operations
  getCallLog(id: string): Promise<CallLog | undefined>;
  getAllCallLogs(): Promise<CallLog[]>;
  getCallLogsByGuest(guestId: string): Promise<CallLog[]>;
  createCallLog(callLog: InsertCallLog): Promise<CallLog>;
  updateCallLog(id: string, updates: Partial<InsertCallLog>): Promise<CallLog | undefined>;
  
  // Guest form operations
  getGuestFormsByGuest(guestId: string): Promise<GuestForm[]>;
  createGuestForm(form: InsertGuestForm): Promise<GuestForm>;
  
  // Notification operations
  getNotificationsByRecipient(recipientId: string, recipientType: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Guest operations
  async getGuest(id: string): Promise<Guest | undefined> {
    const [guest] = await db.select().from(guests).where(eq(guests.id, id));
    return guest || undefined;
  }

  async getGuestByEmail(email: string): Promise<Guest | undefined> {
    const [guest] = await db.select().from(guests).where(eq(guests.email, email));
    return guest || undefined;
  }

  async createGuest(insertGuest: InsertGuest): Promise<Guest> {
    const [guest] = await db.insert(guests).values(insertGuest).returning();
    return guest;
  }

  // Staff operations
  async getStaff(id: string): Promise<Staff | undefined> {
    const [staffMember] = await db.select().from(staff).where(eq(staff.id, id));
    return staffMember || undefined;
  }

  async getStaffByEmail(email: string): Promise<Staff | undefined> {
    const [staffMember] = await db.select().from(staff).where(eq(staff.email, email));
    return staffMember || undefined;
  }

  async createStaff(insertStaff: InsertStaff): Promise<Staff> {
    const [staffMember] = await db.insert(staff).values(insertStaff).returning();
    return staffMember;
  }

  async getAllStaff(): Promise<Staff[]> {
    return await db.select().from(staff).where(eq(staff.isActive, true));
  }

  // Request operations
  async getRequest(id: string): Promise<Request | undefined> {
    const [request] = await db.select().from(requests).where(eq(requests.id, id));
    return request || undefined;
  }

  async getAllRequests(): Promise<Request[]> {
    return await db.select().from(requests).orderBy(desc(requests.createdAt));
  }

  async getRequestsByGuest(guestId: string): Promise<Request[]> {
    return await db.select().from(requests).where(eq(requests.guestId, guestId)).orderBy(desc(requests.createdAt));
  }

  async getRequestsByStatus(status: string): Promise<Request[]> {
    return await db.select().from(requests).where(eq(requests.status, status)).orderBy(desc(requests.createdAt));
  }

  async createRequest(insertRequest: InsertRequest): Promise<Request> {
    const [request] = await db.insert(requests).values(insertRequest).returning();
    return request;
  }

  async updateRequest(id: string, updates: Partial<InsertRequest>): Promise<Request | undefined> {
    const [request] = await db.update(requests).set({ ...updates, updatedAt: new Date() }).where(eq(requests.id, id)).returning();
    return request || undefined;
  }

  // Order operations
  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async getOrdersByGuest(guestId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.guestId, guestId)).orderBy(desc(orders.createdAt));
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db.insert(orders).values(insertOrder).returning();
    return order;
  }

  async updateOrder(id: string, updates: Partial<InsertOrder>): Promise<Order | undefined> {
    const [order] = await db.update(orders).set(updates).where(eq(orders.id, id)).returning();
    return order || undefined;
  }

  // Message operations
  async getMessage(id: string): Promise<Message | undefined> {
    const [message] = await db.select().from(messages).where(eq(messages.id, id));
    return message || undefined;
  }

  async getMessagesByConversation(conversationId: string): Promise<Message[]> {
    return await db.select().from(messages).where(eq(messages.conversationId, conversationId)).orderBy(messages.createdAt);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }

  async markMessageAsRead(id: string): Promise<void> {
    await db.update(messages).set({ isRead: true }).where(eq(messages.id, id));
  }

  // Call log operations
  async getCallLog(id: string): Promise<CallLog | undefined> {
    const [callLog] = await db.select().from(callLogs).where(eq(callLogs.id, id));
    return callLog || undefined;
  }

  async getAllCallLogs(): Promise<CallLog[]> {
    return await db.select().from(callLogs).orderBy(desc(callLogs.createdAt));
  }

  async getCallLogsByGuest(guestId: string): Promise<CallLog[]> {
    return await db.select().from(callLogs).where(eq(callLogs.guestId, guestId)).orderBy(desc(callLogs.createdAt));
  }

  async createCallLog(insertCallLog: InsertCallLog): Promise<CallLog> {
    const [callLog] = await db.insert(callLogs).values(insertCallLog).returning();
    return callLog;
  }

  async updateCallLog(id: string, updates: Partial<InsertCallLog>): Promise<CallLog | undefined> {
    const [callLog] = await db.update(callLogs).set(updates).where(eq(callLogs.id, id)).returning();
    return callLog || undefined;
  }

  // Guest form operations
  async getGuestFormsByGuest(guestId: string): Promise<GuestForm[]> {
    return await db.select().from(guestForms).where(eq(guestForms.guestId, guestId)).orderBy(desc(guestForms.submittedAt));
  }

  async createGuestForm(insertForm: InsertGuestForm): Promise<GuestForm> {
    const [form] = await db.insert(guestForms).values(insertForm).returning();
    return form;
  }

  // Notification operations
  async getNotificationsByRecipient(recipientId: string, recipientType: string): Promise<Notification[]> {
    return await db.select().from(notifications).where(
      and(
        eq(notifications.recipientId, recipientId),
        eq(notifications.recipientType, recipientType)
      )
    ).orderBy(desc(notifications.createdAt));
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const [notification] = await db.insert(notifications).values(insertNotification).returning();
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<void> {
    await db.update(notifications).set({ isRead: true }).where(eq(notifications.id, id));
  }
}

export const storage = new DatabaseStorage();
