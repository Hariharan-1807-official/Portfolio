import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import { app } from "./server";

describe("Express Server API Endpoints", () => {
  
  // Set the environment to test to skip boot listener
  beforeAll(() => {
    process.env.NODE_ENV = "test";
  });

  describe("GET /api/resume", () => {
    it("should return the resume context JSON with correct structure", async () => {
      const res = await request(app).get("/api/resume");
      
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("name", "Hariharan Nandagopal");
      expect(res.body).toHaveProperty("title", "AI Engineer & Full-Stack Developer");
      expect(res.body).toHaveProperty("email", "hariharan18074@gmail.com");
      expect(res.body).toHaveProperty("location");
      expect(res.body).toHaveProperty("education");
      expect(res.body).toHaveProperty("skills");
      expect(res.body).toHaveProperty("projects");
      expect(res.body).toHaveProperty("certifications");
      expect(Array.isArray(res.body.education)).toBe(true);
      expect(Array.isArray(res.body.projects)).toBe(true);
    });
  });

  describe("POST /api/chat", () => {
    it("should fail with 400 if messages are missing or not an array", async () => {
      const res = await request(app)
        .post("/api/chat")
        .send({});
      
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    it("should fail with 400 if user messages are empty", async () => {
      const res = await request(app)
        .post("/api/chat")
        .send({ messages: [] });
      
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    it("should return a chat response text (mock or fallback or live)", async () => {
      const res = await request(app)
        .post("/api/chat")
        .send({
          messages: [
            { id: "1", role: "user", content: "Tell me about your projects." }
          ]
        });
      
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("message");
      expect(typeof res.body.message).toBe("string");
      expect(res.body.message.length).toBeGreaterThan(0);
    });
  });

  describe("POST /api/contact", () => {
    it("should fail with 400 if required fields are missing", async () => {
      const res = await request(app)
        .post("/api/contact")
        .send({ name: "Alice" });
      
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    it("should fail with 400 if email syntax is invalid", async () => {
      const res = await request(app)
        .post("/api/contact")
        .send({
          name: "Alice",
          email: "invalid-email-format",
          message: "Hello Hariharan!"
        });
      
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty("error");
    });

    it("should succeed and verify domain if email syntax is correct", async () => {
      const res = await request(app)
        .post("/api/contact")
        .send({
          name: "Test User",
          email: "test@gmail.com",
          message: "Interested in your AI work!"
        });
      
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("success", true);
      expect(res.body).toHaveProperty("emailVerified", true);
      expect(res.body).toHaveProperty("acknowledgment");
      expect(res.body).toHaveProperty("messageRecieved");
      expect(res.body.messageRecieved).toHaveProperty("name", "Test User");
      expect(res.body.messageRecieved).toHaveProperty("email", "test@gmail.com");
    });
  });
}, 30000);
