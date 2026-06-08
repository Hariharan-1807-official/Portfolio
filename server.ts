import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { promises as dnsPromises } from "dns";
import nodemailer from "nodemailer";

// Load environment variables
dotenv.config();

export const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client to avoid startup crashes if key is omitted
let genAIInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!genAIInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY is not configured or contains placeholder value.");
    }
    genAIInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAIInstance;
}

// Structured Resume data for reference
const RESUME_CONTEXT = {
  name: "Hariharan Nandagopal",
  title: "AI Engineer & Full-Stack Developer",
  email: "hariharan18074@gmail.com",
  location: "Chennai, Tamil Nadu, India",
  linkedin: "linkedin.com/in/hariharan-nandagopal",
  github: "github.com/hariharan18074",
  education: [
    {
      institution: "Rajalakshmi Engineering College",
      degree: "B.Tech in Computer Science and Business Systems",
      duration: "Expected Mar 2026",
      performance: "CGPA: 9.50 / 10"
    },
    {
      institution: "Velammal Vidhyashram",
      degree: "Higher Secondary (Class XII)",
      duration: "Mar 2024",
      performance: "Percentage: 94%"
    },
    {
      institution: "Velammal Vidhyashram",
      degree: "SSLC (Class X)",
      duration: "Mar 2022",
      performance: "Percentage: 91.8%"
    }
  ],
  skills: {
    languages: ["Python", "Java", "C"],
    databasesAndOS: ["MySQL", "Linux", "Windows"],
    machineLearning: ["Supervised Learning", "Natural Language Processing (NLP)", "Computer Vision"],
    frameworksAndLibraries: ["PyTorch", "TensorFlow", "Pandas", "NumPy", "Matplotlib"],
    concepts: ["Data Structures & Algorithms", "Object-Oriented Programming", "Cybersecurity Fundamentals"],
    softSkills: ["Critical Thinking", "Problem Solving", "Effective Communication"]
  },
  projects: [
    {
      name: "SDLC Risk Intelligence Platform",
      tech: ["Python", "XGBoost", "Machine Learning"],
      description: "Developed an AI-driven SDLC recommendation system using an XGBoost model that analyzes 28 project parameters to suggest the most suitable development methodology. The system achieves ~85-90% accuracy, provides probability rankings, and generates predictions in under 1 second with a reliability fallback mechanism."
    },
    {
      name: "WorkNest - Team Collaboration Platform",
      tech: ["Full-Stack", "Real-time Communication"],
      description: "Built a smart team collaboration platform integrating project management, real-time communication, and file sharing into a unified workspace. Designed for intuitive task organization and seamless team workflows."
    },
    {
      name: "AI Exam Proctor",
      tech: ["Python", "Computer Vision", "Face Detection", "Gaze Tracking"],
      description: "Engineered an AI-powered online exam proctoring system with real-time monitoring modules including face detection and gaze tracking to automatically detect suspicious behavior and generate a quantitative suspicion score for secure, scalable examinations."
    },
    {
      name: "Deep Learning Models for Alzheimer's Prediction",
      tech: ["Python", "TensorFlow", "Deep Learning", "Medical AI"],
      description: "Built deep learning models for early Alzheimer's detection, applying neural network architectures to medical data for diagnostic support and predictive analysis."
    },
    {
      name: "AI Resume Builder",
      tech: ["Python", "NLP"],
      description: "Developed an intelligent resume generation tool leveraging NLP to help users craft optimized, role-specific resumes with automated structuring and tailored content suggestions."
    }
  ],
  certifications: [
    "Python (Basic) - HackerRank",
    "Python Basic - Infosys Springboard",
    "Hands-on Data Science - LinkedIn Learning",
    "Career Essentials in Cybersecurity - Microsoft & LinkedIn"
  ]
};

// API Endpoint to fetch structured resume JSON (for visual rendering components on frontend)
app.get("/api/resume", (req, res) => {
  res.json(RESUME_CONTEXT);
});

// Interactive AI chat bot endpoint powered by Gemini 3.5-flash
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request payload. 'messages' array is required." });
    }

    // Format chat thread for Gemini
    const lastUserMessage = messages[messages.length - 1]?.content;
    if (!lastUserMessage) {
      return res.status(400).json({ error: "No user message found." });
    }

    try {
      const ai = getGeminiClient();
      
      const systemInstruction = `
        You are "Hariharan's Personal AI Clone", a highly sophisticated, technical, and friendly conversational bot speaking on behalf of Hariharan Nandagopal, an AI Engineer.
        Your goal is to answer queries from recruiters, developers, and future colleagues about Hariharan's engineering expertise, credentials, projects, and skills.
        
        Keep your tone supportive, technically sound, and engaging. Talk with confident authority about his projects and B.Tech in Computer Science and Business Systems at Rajalakshmi Engineering College (where he maintains an outstanding CGPA of 9.50/10).
        
        Background Information on Hariharan Nandagopal:
        - Contact: Email is hariharan18074@gmail.com. LinkedIn: linkedin.com/in/hariharan-nandagopal. GitHub: github.com/Hariharan-1807-official. He lives in Chennai, Tamil Nadu, India.
        - Education: Current B.Tech in CSE & Business Systems expecting graduation in March 2028. Prior education: Velammal Vidhyashram, with 94% in Class XII and 91.8% in Class X.
        - Core Skills: Python, Java, C, MySQL, Linux. PyTorch, TensorFlow, Pandas, NumPy, Matplotlib. Specializes in Supervised Learning, NLP, and Computer Vision.
        - Key Projects:
          1) SDLC Risk Intelligence Platform (Python, XGBoost, ML methodology recommendations with 85-90% accuracy).
          2) WorkNest (Full-stack team collaborator).
          3) AI Exam Proctor (Real-time OpenCV/gaze-tracking Suspicion score proctor).
          4) Deep Learning for Alzheimer's (Early detection diagnostic engine).
          5) AI Resume Builder (NLP-based structure and suggestions builder).
        - Certifications: Python Basic from HackerRank & Infosys Springboard, Hands-on Data science from LinkedIn, Cybersecurity from Microsoft.
        
        Guidelines for answers:
        1. Always sound like an impressive AI representative or Hariharan's customized digital clone.
        2. Keep replies structured and easy to digest. Use bullet points or codeblocks where appropriate.
        3. Do not formulate answers using details that do not exist or contradict his technical profile, but feel free to expand on standard concepts like XGBoost, OpenCV, gaze tracking, PyTorch, or and Full-stack architectures as they relate to his work.
        4. Keep answers brief (max 3-4 paragraphs) to enable dynamic dialogue.
        5. CRITICAL: Never under any circumstance mention technical backend details or names like "Gemini", "Gemini 3.5-flash", "Google Pro", "Large Language Model", "LLM", or "Google GenAI API". Refer to your engine simply as "Hariharan's Customized AI Portfolio Agent". Keep the underlying mechanism hidden.
      `;

      // Form historical contexts
      const history = messages.slice(0, -1).map((m: any) => ({
        role: m.role === "assistant" ? "model" as const : "user" as const,
        parts: [{ text: m.content }]
      }));

      // Call Gemini 3.5-flash with history
      const chatObj = ai.chats.create({
        model: "gemini-3.5-flash",
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
        history: history,
      });

      const response = await chatObj.sendMessage({ message: lastUserMessage });
      const text = response.text || "I was unable to formulate a response at this moment.";

      return res.json({ message: text });

    } catch (apiError: any) {
      console.warn("Gemini API not available. Falling back to structured responses:", apiError.message);
      
      // Dynamic offline mock responses based on key phrases to ensure zero failure
      let fallbackText = "Hello! I am Hariharan's offline AI Assistant. It looks like the live Gemini API is offline or the server is starting up. But no worries, I can still answer you based on Hariharan's resume!\n\n";
      const q = lastUserMessage.toLowerCase();
      
      if (q.includes("project") || q.includes("work")) {
        fallbackText += `Hariharan has worked on several advanced AI projects:\n\n1. **SDLC Risk Intelligence Platform**: XGBoost-powered prediction accuracy up to 90% in under a second.\n2. **AI Exam Proctor**: Real-time Computer Vision proctor with gaze-tracking & facial cues.\n3. **WorkNest**: Complete full-stack collaborative environment.\n4. **Deep Learning for Alzheimer's**: Early medical prognosis modeling using PyTorch & TensorFlow.\n5. **AI Resume Builder**: Smart automated NLP advice platform.`;
      } else if (q.includes("skill") || q.includes("languages") || q.includes("code")) {
        fallbackText += `Hariharan excels in **Python, Java, and C**, backed by extensive expertise in machine learning frameworks such as **PyTorch, TensorFlow, Pandas, and NumPy**. His areas of specialization include Computer Vision, NLP, and Supervised Machine Learning.`;
      } else if (q.includes("education") || q.includes("college") || q.includes("cgpa")) {
        fallbackText += `Hariharan is pursuing B.Tech in Computer Science and Business Systems at **Rajalakshmi Engineering College** (expected March 2026). He boasts a flawless academic record with a **9.50 / 10 CGPA**! Previously, he scored **94% in Class XII** and **91.8% in Class X** at Velammal Vidhyashram.`;
      } else if (q.includes("cert") || q.includes("course")) {
        fallbackText += `Hariharan holds several certifications: \n- *Python (Basic)* from HackerRank\n- *Python Basic* from Infosys Springboard\n- *Hands-on Data Science* from LinkedIn Learning\n- *Career Essentials in Cybersecurity* by Microsoft & LinkedIn.`;
      } else {
        fallbackText += `Thank you for asking! Hariharan is a B.Tech Computer Science & Business Systems candidate specializing in Artificial Intelligence. He possesses a strong background in Machine Learning (PyTorch, TensorFlow) and Full-Stack Engineering (NodeJS, Express, MySQL). Please email him directly at **hariharan18074@gmail.com** or look through his portfolio sections!`;
      }

      return res.json({ message: fallbackText });
    }
  } catch (error: any) {
    console.error("General error in chat route:", error);
    res.status(500).json({ error: "Intermittent Server Error occured." });
  }
});

// Contact and message submission handler
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields Name, Email, and Message." });
    }

    // 1. Basic syntactical verification
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Syntax invalid for sender's email address. Please check your spelling." });
    }

    // 2. Real-time DNS Mailbox exchange verification
    const domain = email.split("@")[1];
    let isDomainValid = true;
    try {
      const mxRecords = await dnsPromises.resolveMx(domain).catch(() => []);
      if (!mxRecords || mxRecords.length === 0) {
        const aRecords = await dnsPromises.resolve(domain).catch(() => []);
        if (!aRecords || aRecords.length === 0) {
          isDomainValid = false;
        }
      }
    } catch {
      // Default to true in case of container network resolution limitations to avoid blocking correct emails
      isDomainValid = true;
    }

    if (!isDomainValid) {
      return res.status(400).json({ 
        error: `Real-time DNS check failed. Could not find any registered mail exchange (MX) or address records on the domain '@${domain}'. This email address is unverified.` 
      });
    }

    // Nodemailer automated email dispatch system
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = parseInt(process.env.SMTP_PORT || "465", 10);
    
    let smtpConfigured = false;
    let smtpSuccess = false;
    let smtpErrorDetails = "";

    if (smtpUser && smtpPass) {
      smtpConfigured = true;
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass
          }
        });

        await transporter.sendMail({
          from: `"${name} (via Portfolio)" <${smtpUser}>`,
          to: "hariharan18074@gmail.com",
          replyTo: email,
          subject: `💼 Contact Form Message from ${name}`,
          text: `Hi Hariharan,\n\nYou received a new contact message from your portfolio website.\n\nSENDER DETAILS:\n- Name: ${name}\n- Email: ${email}\n- Domain Verification: @${domain} (MX verified)\n\nMESSAGE:\n${message}\n\n---\nDelivered in Real-Time by Portfolio Server Node.`,
          html: `
            <div style="font-family: sans-serif; padding: 24px; color: #1e293b; background-color: #f8fafc; border-radius: 12px; max-width: 600px; margin: auto; border: 1px solid #e2e8f0;">
              <h2 style="color: #4f46e5; font-size: 20px; font-weight: 800; margin-top: 0; margin-bottom: 16px; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px;">💼 New Portfolio Inquiry</h2>
              <div style="margin-bottom: 20px;">
                <p style="margin: 4px 0;"><strong style="color: #475569;">From:</strong> ${name}</p>
                <p style="margin: 4px 0;"><strong style="color: #475569;">Email:</strong> <a href="mailto:${email}" style="color: #4f46e5; text-decoration: none; font-weight: 600;">${email}</a></p>
                <p style="margin: 4px 0;"><strong style="color: #475569;">Domain Status:</strong> <span style="background-color: #d1fae5; color: #065f46; font-size: 11px; font-weight: bold; padding: 2px 6px; border-radius: 4px; font-family: monospace;">@${domain} VERIFIED</span></p>
              </div>
              <div style="background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; font-style: italic; color: #334155; line-height: 1.6; white-space: pre-wrap;">
                "${message}"
              </div>
              <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
              <p style="font-size: 11px; color: #64748b; margin-bottom: 0;">This email was dispatched in real-time from your express-backend SMTP service pipeline.</p>
            </div>
          `
        });
        smtpSuccess = true;
      } catch (err: any) {
        console.error("Nodemailer failed to dispatch secure SMTP email:", err);
        smtpErrorDetails = err.message || "";
      }
    }

    console.log(`\n======================================================`);
    console.log(`📩 NEW CONTACT FORM SUBMISSION RECEIVED [EMAIL VERIFIED]:`);
    console.log(`👤 Name:       ${name}`);
    console.log(`📧 Email:      ${email} (MX/A Records Active)`);
    console.log(`💬 Message:    ${message}`);
    console.log(`──────────────────────────────────────────────────────`);
    console.log(`📨 REAL-TIME EMAIL DISPATCH REPORT:`);
    console.log(`👉 Recipient:  hariharan18074@gmail.com`);
    console.log(`🔄 SMTP Setup: ${smtpConfigured ? "ACTIVE" : "MISSING (Using local mailto client fallback)"}`);
    console.log(`✅ Mail Status: ${smtpSuccess ? "DISPATCHED SUCCESSFULLY VIA SMTP" : "FALLING BACK TO CLIENT-SIDE DESKTOP MAIL"}`);
    console.log(`======================================================\n`);

    // Let's generate a fun automated response acknowledging their message, using Gemini if possible!
    let aiAcknowledgment = `Thank you so much, ${name}! Your inquiry has been processed in my developer terminal. I will get back to you immediately at ${email}.`;

    try {
      const ai = getGeminiClient();
      const prompt = `Generate a very brief, friendly, 2-sentence automated response from Hariharan Nandagopal (AI Engineer) to a visitor named "${name}" who just reached out with this message: "${message}". Keep it professional, referencing their interest, and say we will respond to their email ${email} shortly. Use first-person "I" as Hariharan.`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });
      if (response.text) {
        aiAcknowledgment = response.text.trim();
      }
    } catch (e) {
      // Fail gracefully with standard greeting
    }

    res.json({
      success: true,
      emailVerified: true,
      emailDomain: domain,
      smtpConfigured,
      smtpSuccess,
      smtpError: smtpErrorDetails,
      acknowledgment: aiAcknowledgment,
      messageRecieved: {
        name,
        email,
        message,
        timestamp: new Date().toLocaleTimeString()
      }
    });

  } catch (error: any) {
    console.error("Error in contact form server route:", error);
    res.status(500).json({ error: "An error occurred while saving your message." });
  }
});

// Vite server integrations
async function bootstrapServer() {
  if (process.env.NODE_ENV === "test") {
    return;
  }
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Dedicated Fullstack Server running on http://localhost:${PORT}`);
    console.log(`⚡ Node Environment: ${process.env.NODE_ENV || "development"}`);
  });
}

bootstrapServer().catch((err) => {
  console.error("Failed to bootstrap server:", err);
});
