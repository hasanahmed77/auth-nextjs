# Mini Project #2 — Personalized Practice Generator

A small authenticated Next.js app that lets users **generate personalized worksheets** by selecting a topic, with **progress saved securely** in Supabase.  

This project is designed as a **learning slice for real-world SaaS apps**: authentication, server actions, DB interactions, and personalization — without overengineering.

---

## 🧩 Features

### Authentication
- Sign up, login, logout using **Supabase Auth**  
- Protected routes for dashboard and practice pages  
- SPA-friendly logout with instant navbar update  

### Topic Selection & Worksheet Generation
- Users select a subject and topic  
- Generate **dummy worksheets** (5–7 questions)  
- Worksheets saved in **Supabase DB**  
- Tracks **completion status**  

### Dashboard
- View previously generated worksheets  
- See completion status  

### Navbar
- Transparent with black bottom border  
- Shows logout button **only when logged in**  
- Responsive and SPA-friendly  

### Security
- Row Level Security (RLS) ensures users only access their own worksheets  
- Server actions handle worksheet creation securely  
