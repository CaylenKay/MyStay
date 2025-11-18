import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Guests (hotel guests using the app)
export const guests = pgTable("guests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  roomNumber: text("room_number"),
  reservationCode: text("reservation_code"),
  loyaltyTier: text("loyalty_tier").default("standard"), // standard, silver, gold, platinum
  checkInDate: timestamp("check_in_date"),
  checkOutDate: timestamp("check_out_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Staff members
export const staff = pgTable("staff", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull(), // admin, front-desk, housekeeping, maintenance, concierge
  department: text("department").notNull(), // front-desk, housekeeping, maintenance, concierge, management
  phone: text("phone"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Service requests
export const requests = pgTable("requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // housekeeping, maintenance, concierge, room-service
  category: text("category").notNull(), // cleaning, towels, amenities, repair, recommendation, etc.
  description: text("description").notNull(),
  priority: text("priority").default("normal").notNull(), // low, normal, high, urgent
  status: text("status").default("new").notNull(), // new, assigned, in-progress, completed, cancelled
  guestId: varchar("guest_id").notNull().references(() => guests.id),
  roomNumber: text("room_number").notNull(),
  assignedToId: varchar("assigned_to_id").references(() => staff.id),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

// Menu orders
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  guestId: varchar("guest_id").notNull().references(() => guests.id),
  roomNumber: text("room_number").notNull(),
  items: jsonb("items").notNull(), // Array of {name, quantity, price, notes}
  totalPrice: integer("total_price").notNull(), // In cents
  status: text("status").default("pending").notNull(), // pending, preparing, delivered, cancelled
  deliveryNotes: text("delivery_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  deliveredAt: timestamp("delivered_at"),
});

// Messages (real-time chat)
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  conversationId: text("conversation_id").notNull(), // guest-{guestId} or custom
  senderType: text("sender_type").notNull(), // guest or staff
  senderId: varchar("sender_id").notNull(),
  senderName: text("sender_name").notNull(),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// VoIP call logs
export const callLogs = pgTable("call_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  guestId: varchar("guest_id").notNull().references(() => guests.id),
  guestName: text("guest_name").notNull(),
  roomNumber: text("room_number").notNull(),
  staffId: varchar("staff_id").references(() => staff.id),
  staffName: text("staff_name"),
  duration: integer("duration"), // In seconds
  callType: text("call_type").default("inbound").notNull(), // inbound, outbound
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Pre-arrival and post-stay forms
export const guestForms = pgTable("guest_forms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  guestId: varchar("guest_id").notNull().references(() => guests.id),
  formType: text("form_type").notNull(), // pre-arrival, post-stay, feedback
  formData: jsonb("form_data").notNull(), // Flexible JSON for different form types
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

// Notifications
export const notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  recipientType: text("recipient_type").notNull(), // guest or staff
  recipientId: varchar("recipient_id").notNull(),
  type: text("type").notNull(), // request-update, message, call, system
  title: text("title").notNull(),
  message: text("message").notNull(),
  relatedId: varchar("related_id"), // ID of related request, message, etc.
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const guestsRelations = relations(guests, ({ many }) => ({
  requests: many(requests),
  orders: many(orders),
  callLogs: many(callLogs),
  forms: many(guestForms),
}));

export const staffRelations = relations(staff, ({ many }) => ({
  assignedRequests: many(requests),
  callLogs: many(callLogs),
}));

export const requestsRelations = relations(requests, ({ one }) => ({
  guest: one(guests, {
    fields: [requests.guestId],
    references: [guests.id],
  }),
  assignedTo: one(staff, {
    fields: [requests.assignedToId],
    references: [staff.id],
  }),
}));

export const ordersRelations = relations(orders, ({ one }) => ({
  guest: one(guests, {
    fields: [orders.guestId],
    references: [guests.id],
  }),
}));

export const callLogsRelations = relations(callLogs, ({ one }) => ({
  guest: one(guests, {
    fields: [callLogs.guestId],
    references: [guests.id],
  }),
  staff: one(staff, {
    fields: [callLogs.staffId],
    references: [staff.id],
  }),
}));

export const guestFormsRelations = relations(guestForms, ({ one }) => ({
  guest: one(guests, {
    fields: [guestForms.guestId],
    references: [guests.id],
  }),
}));

// Insert schemas
export const insertGuestSchema = createInsertSchema(guests).omit({
  id: true,
  createdAt: true,
});

export const insertStaffSchema = createInsertSchema(staff).omit({
  id: true,
  createdAt: true,
});

export const insertRequestSchema = createInsertSchema(requests).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  completedAt: true,
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  deliveredAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const insertCallLogSchema = createInsertSchema(callLogs).omit({
  id: true,
  createdAt: true,
});

export const insertGuestFormSchema = createInsertSchema(guestForms).omit({
  id: true,
  submittedAt: true,
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true,
});

// Types
export type Guest = typeof guests.$inferSelect;
export type InsertGuest = z.infer<typeof insertGuestSchema>;

export type Staff = typeof staff.$inferSelect;
export type InsertStaff = z.infer<typeof insertStaffSchema>;

export type Request = typeof requests.$inferSelect;
export type InsertRequest = z.infer<typeof insertRequestSchema>;

export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type CallLog = typeof callLogs.$inferSelect;
export type InsertCallLog = z.infer<typeof insertCallLogSchema>;

export type GuestForm = typeof guestForms.$inferSelect;
export type InsertGuestForm = z.infer<typeof insertGuestFormSchema>;

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;
