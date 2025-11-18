import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import bcrypt from "bcrypt";
import { storage } from "./storage";
import {
  insertGuestSchema,
  insertStaffSchema,
  insertRequestSchema,
  insertOrderSchema,
  insertMessageSchema,
  insertCallLogSchema,
  insertGuestFormSchema,
  insertNotificationSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Guest endpoints
  app.get("/api/guests/:id", async (req, res) => {
    try {
      const guest = await storage.getGuest(req.params.id);
      if (!guest) {
        return res.status(404).json({ error: "Guest not found" });
      }
      res.json(guest);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch guest" });
    }
  });

  app.get("/api/guests/email/:email", async (req, res) => {
    try {
      const guest = await storage.getGuestByEmail(req.params.email);
      if (!guest) {
        return res.status(404).json({ error: "Guest not found" });
      }
      res.json(guest);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch guest" });
    }
  });

  app.post("/api/guests", async (req, res) => {
    try {
      const validatedData = insertGuestSchema.parse(req.body);
      const guest = await storage.createGuest(validatedData);
      res.status(201).json(guest);
    } catch (error) {
      res.status(400).json({ error: "Invalid guest data" });
    }
  });

  // Staff endpoints
  app.get("/api/staff/:id", async (req, res) => {
    try {
      const staffMember = await storage.getStaff(req.params.id);
      if (!staffMember) {
        return res.status(404).json({ error: "Staff not found" });
      }
      // Don't send password
      const { password, ...staffWithoutPassword } = staffMember;
      res.json(staffWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch staff" });
    }
  });

  app.get("/api/staff", async (req, res) => {
    try {
      const allStaff = await storage.getAllStaff();
      // Remove passwords
      const staffWithoutPasswords = allStaff.map(({ password, ...rest }) => rest);
      res.json(staffWithoutPasswords);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch staff" });
    }
  });

  app.post("/api/staff/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const staffMember = await storage.getStaffByEmail(email);
      
      if (!staffMember) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      const passwordMatch = await bcrypt.compare(password, staffMember.password);
      if (!passwordMatch) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      const { password: _, ...staffWithoutPassword } = staffMember;
      res.json(staffWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.post("/api/staff", async (req, res) => {
    try {
      const validatedData = insertStaffSchema.parse(req.body);
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);
      const staffMember = await storage.createStaff({
        ...validatedData,
        password: hashedPassword,
      });
      const { password, ...staffWithoutPassword } = staffMember;
      res.status(201).json(staffWithoutPassword);
    } catch (error) {
      res.status(400).json({ error: "Invalid staff data" });
    }
  });

  // Request endpoints
  app.get("/api/requests", async (req, res) => {
    try {
      const { status, guestId } = req.query;
      
      let requests;
      if (status && typeof status === "string") {
        requests = await storage.getRequestsByStatus(status);
      } else if (guestId && typeof guestId === "string") {
        requests = await storage.getRequestsByGuest(guestId);
      } else {
        requests = await storage.getAllRequests();
      }
      
      res.json(requests);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch requests" });
    }
  });

  app.get("/api/requests/:id", async (req, res) => {
    try {
      const request = await storage.getRequest(req.params.id);
      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }
      res.json(request);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch request" });
    }
  });

  app.post("/api/requests", async (req, res) => {
    try {
      const validatedData = insertRequestSchema.parse(req.body);
      const request = await storage.createRequest(validatedData);
      
      // Broadcast new request via WebSocket
      broadcastToStaff({
        type: "new_request",
        data: request,
      });
      
      res.status(201).json(request);
    } catch (error) {
      res.status(400).json({ error: "Invalid request data" });
    }
  });

  app.patch("/api/requests/:id", async (req, res) => {
    try {
      const request = await storage.updateRequest(req.params.id, req.body);
      if (!request) {
        return res.status(404).json({ error: "Request not found" });
      }
      
      // Broadcast request update via WebSocket
      broadcastToAll({
        type: "request_updated",
        data: request,
      });
      
      res.json(request);
    } catch (error) {
      res.status(400).json({ error: "Failed to update request" });
    }
  });

  // Order endpoints
  app.get("/api/orders", async (req, res) => {
    try {
      const { guestId } = req.query;
      
      if (guestId && typeof guestId === "string") {
        const orders = await storage.getOrdersByGuest(guestId);
        return res.json(orders);
      }
      
      res.status(400).json({ error: "guestId query parameter required" });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const validatedData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(validatedData);
      
      // Broadcast new order via WebSocket
      broadcastToStaff({
        type: "new_order",
        data: order,
      });
      
      res.status(201).json(order);
    } catch (error) {
      res.status(400).json({ error: "Invalid order data" });
    }
  });

  app.patch("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.updateOrder(req.params.id, req.body);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      
      // Broadcast order update via WebSocket
      broadcastToAll({
        type: "order_updated",
        data: order,
      });
      
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: "Failed to update order" });
    }
  });

  // Message endpoints
  app.get("/api/messages/:conversationId", async (req, res) => {
    try {
      const messages = await storage.getMessagesByConversation(req.params.conversationId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const validatedData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(validatedData);
      
      // Broadcast message via WebSocket
      broadcastToConversation(validatedData.conversationId, {
        type: "new_message",
        data: message,
      });
      
      res.status(201).json(message);
    } catch (error) {
      res.status(400).json({ error: "Invalid message data" });
    }
  });

  app.patch("/api/messages/:id/read", async (req, res) => {
    try {
      await storage.markMessageAsRead(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to mark message as read" });
    }
  });

  // Call log endpoints
  app.get("/api/call-logs", async (req, res) => {
    try {
      const { guestId } = req.query;
      
      let callLogs;
      if (guestId && typeof guestId === "string") {
        callLogs = await storage.getCallLogsByGuest(guestId);
      } else {
        callLogs = await storage.getAllCallLogs();
      }
      
      res.json(callLogs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch call logs" });
    }
  });

  app.post("/api/call-logs", async (req, res) => {
    try {
      const validatedData = insertCallLogSchema.parse(req.body);
      const callLog = await storage.createCallLog(validatedData);
      
      // Broadcast new call log via WebSocket
      broadcastToStaff({
        type: "new_call",
        data: callLog,
      });
      
      res.status(201).json(callLog);
    } catch (error) {
      res.status(400).json({ error: "Invalid call log data" });
    }
  });

  app.patch("/api/call-logs/:id", async (req, res) => {
    try {
      const callLog = await storage.updateCallLog(req.params.id, req.body);
      if (!callLog) {
        return res.status(404).json({ error: "Call log not found" });
      }
      res.json(callLog);
    } catch (error) {
      res.status(400).json({ error: "Failed to update call log" });
    }
  });

  // Guest form endpoints
  app.get("/api/guest-forms/:guestId", async (req, res) => {
    try {
      const forms = await storage.getGuestFormsByGuest(req.params.guestId);
      res.json(forms);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch forms" });
    }
  });

  app.post("/api/guest-forms", async (req, res) => {
    try {
      const validatedData = insertGuestFormSchema.parse(req.body);
      const form = await storage.createGuestForm(validatedData);
      res.status(201).json(form);
    } catch (error) {
      res.status(400).json({ error: "Invalid form data" });
    }
  });

  // Notification endpoints
  app.get("/api/notifications/:recipientId", async (req, res) => {
    try {
      const { recipientType } = req.query;
      if (!recipientType || typeof recipientType !== "string") {
        return res.status(400).json({ error: "recipientType query parameter required" });
      }
      
      const notifications = await storage.getNotificationsByRecipient(
        req.params.recipientId,
        recipientType
      );
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch notifications" });
    }
  });

  app.post("/api/notifications", async (req, res) => {
    try {
      const validatedData = insertNotificationSchema.parse(req.body);
      const notification = await storage.createNotification(validatedData);
      
      // Broadcast notification via WebSocket
      broadcastToUser(validatedData.recipientId, {
        type: "notification",
        data: notification,
      });
      
      res.status(201).json(notification);
    } catch (error) {
      res.status(400).json({ error: "Invalid notification data" });
    }
  });

  app.patch("/api/notifications/:id/read", async (req, res) => {
    try {
      await storage.markNotificationAsRead(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to mark notification as read" });
    }
  });

  // Create HTTP server
  const httpServer = createServer(app);

  // Set up WebSocket server on /ws path
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  // Store connected clients with metadata
  const clients = new Map<WebSocket, { userId?: string; userType?: string; conversationId?: string }>();

  wss.on("connection", (ws: WebSocket) => {
    console.log("New WebSocket connection");
    clients.set(ws, {});

    ws.on("message", (data: Buffer) => {
      try {
        const message = JSON.parse(data.toString());
        
        // Handle client identification
        if (message.type === "identify") {
          clients.set(ws, {
            userId: message.userId,
            userType: message.userType,
            conversationId: message.conversationId,
          });
          console.log(`Client identified: ${message.userType} ${message.userId}`);
        }
        
        // Handle other message types as needed
      } catch (error) {
        console.error("WebSocket message error:", error);
      }
    });

    ws.on("close", () => {
      clients.delete(ws);
      console.log("WebSocket connection closed");
    });
  });

  // Broadcast functions
  function broadcastToAll(message: any) {
    const data = JSON.stringify(message);
    clients.forEach((metadata, client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  function broadcastToStaff(message: any) {
    const data = JSON.stringify(message);
    clients.forEach((metadata, client) => {
      if (metadata.userType === "staff" && client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  function broadcastToUser(userId: string, message: any) {
    const data = JSON.stringify(message);
    clients.forEach((metadata, client) => {
      if (metadata.userId === userId && client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  function broadcastToConversation(conversationId: string, message: any) {
    const data = JSON.stringify(message);
    clients.forEach((metadata, client) => {
      if (metadata.conversationId === conversationId && client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  return httpServer;
}
