# Apar System — Enterprise Laptop & Desktop Sales, Chip-Level Repair & Corporate AMC

A high-performance, enterprise-grade web application built with **Next.js 14+ (App Router)**, **React 19**, **Tailwind CSS**, and **TypeScript**, designed for modern computer hardware sales, custom workstation configuration, and professional chip-level repair tracking.

---

## 🎨 Visual Identity & Theme (Option B: Clean Corporate Light Mode)
* **Primary Royal Blue:** `#2563eb` (Blue-600) & `#1d4ed8` (Blue-700)
* **Dark Slate Neutral:** `#0f172a` (Slate-900) & `#334155` (Slate-700)
* **Backgrounds:** Clean Crisp White (`#ffffff`), Subtle Tint (`#f8fafc` / `#f1f5f9`)
* **Accents:** 
  * Emerald Green (`#16a34a`) for "Warranty Active", "In Stock", "Ready for Delivery"
  * Amber (`#d97706`) for "Diagnostic in Progress"

---

## 🚀 Core Features & Modules

### 1. Dual-Intent Corporate Homepage (`/`)
* **Service Estimator Widget:** Embedded interactive calculator to select Device Type $\rightarrow$ Brand $\rightarrow$ Reported Issue to calculate instant starting cost and turnaround time.
* **Trust Standard:** 4 Key Pillars (Advanced BGA Chip-Level Lab, 90-Day to 1-Year Written Warranty, Same-Day Express Service, Secure Doorstep Pickup).
* **Featured Systems Showcase:** Filterable view of Corporate Laptops, Workstations, and Certified Refurbished machines.
* **Testimonials & Social Proof:** 4.9★ Google Review score with authentic B2B client and retail reviews.

### 2. Interactive Repair Booking Engine (`/book-repair`)
* **Service Modes:** Walk-in to Service Center OR Insured Doorstep Courier Collection.
* **Device Selector:** Laptop, Desktop, MacBook, All-in-One, Workstation across Dell, HP, Lenovo, Apple, ASUS, Acer, etc.
* **Instant Ticket Generation:** Submits to `/api/tickets` and returns an immediate tracking ID (e.g., `APAR-7841`) with SMS/WhatsApp confirmation simulation.

### 3. Real-Time 6-Stage Repair Tracker (`/track-ticket`)
* Real-time search by **Ticket ID** or **Customer Mobile Number**.
* **Visual Stepper Timeline:**
  1. `CHECKED_IN` — Device Received & Physical Inspection
  2. `DIAGNOSIS` — Hardware & Microscopic Diagnosis
  3. `WAITING_APPROVAL` — Quotation Approval
  4. `REPAIRING` — Silicon Micro-Soldering & Component Rework
  5. `QC_TESTING` — Stress Testing & 24hr Burn-In
  6. `READY_FOR_DELIVERY` — Sanitization & Warranty Certification
* Features engineer diagnostic bench notes, advance payment calculations, and a **"Print Job Sheet"** view.
* **Pre-seeded demo tickets available for instant 1-click testing:**
  * `APAR-7841` — Dell Latitude Motherboard Chip-Level Repair
  * `APAR-8293` — MacBook Air Liquid Spill Ultrasonic Cleaning
  * `APAR-9104` — Corporate Fleet ThinkPad SSD/RAM Upgrade (Ready for Handover)

### 4. Interactive Custom PC Configurator (`/pc-builder`)
* Modeled after top configurators (NZXT BLD, Puget Systems).
* Choose CPU, Motherboard, RAM, GPU, NVMe Storage, Power Supply (PSU), Case, and Cooling.
* **Real-time Compatibility & Power Engine:**
  * Socket compatibility checks (LGA1700 vs. AM5).
  * Live peak wattage estimator with PSU headroom warnings.
  * Real-time price tally + 18% GST calculation.
  * Direct "Send Build to Technician" and "Print Spec Sheet" actions.

### 5. Hardware Sales Catalog (`/products` & `/products/[id]`)
* Searchable by CPU, GPU, brand, and series.
* Category filtering: Business Laptops, Gaming Laptops, Workstations, and Certified Refurbished (Grade A++).
* Dedicated product detail pages with deep technical specification tables, warranty cards, and direct WhatsApp order links.

### 6. Corporate Annual Maintenance Contracts (`/amc`)
* Tiered AMC Packages for small offices, growing teams, and enterprise server rooms:
  * **Standard Corporate** (Quarterly preventive cleaning & patch audit)
  * **Business Pro AMC** (Monthly on-site maintenance, unlimited breakdown calls, standby buffer laptops, 4-hour SLA)
  * **Enterprise Mission-Critical** (Dedicated resident on-site engineer, 2-hour SLA, server & network management)
* Interactive proposal generator connected to `/api/amc`.

### 7. Staff & Technician Operations Portal (`/admin`)
* Real-time overview of all workbench repair tickets and corporate leads.
* Update ticket progress stages (`DIAGNOSIS` $\rightarrow$ `REPAIRING` $\rightarrow$ `READY_FOR_DELIVERY`), append engineer notes, and publish live to customer tracking in one click.

---

## 📂 Project Directory Structure

```
aparsystem/
├── data/
│   └── store.json          # Persistent file-backed database (Tickets, Products, PC Parts, AMC)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── amc/        # Corporate AMC API
│   │   │   ├── pc-parts/   # Custom PC Parts API
│   │   │   ├── products/   # Hardware Store API
│   │   │   └── tickets/    # Service Tickets API (GET, POST, PATCH)
│   │   ├── admin/          # Staff Workbench Portal
│   │   ├── amc/            # Corporate AMC Page & Quotation Form
│   │   ├── book-repair/    # Diagnostic & Service Booking Flow
│   │   ├── pc-builder/     # Interactive Custom PC Configurator
│   │   ├── products/       # Hardware Store & Product Detail Pages
│   │   ├── services/       # Repair Services & FAQ Page
│   │   ├── track-ticket/   # Live Repair Tracker
│   │   ├── globals.css     # Clean Corporate Styling
│   │   ├── layout.tsx      # Global Layout (TrustHeader + Navbar + Footer)
│   │   └── page.tsx        # Homepage
│   ├── components/
│   │   ├── AMCShowcase.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── Footer.tsx
│   │   ├── HomeHero.tsx
│   │   ├── Navbar.tsx
│   │   ├── ServiceEstimatorWidget.tsx
│   │   ├── ServicesGrid.tsx
│   │   ├── Testimonials.tsx
│   │   ├── TrustBadges.tsx
│   │   └── TrustHeader.tsx
│   └── lib/
│       ├── db.ts           # Database Operations & Initial Seed Store
│       └── types.ts        # TypeScript Interfaces
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## ⚡ How to Run

Inside `F:\Clients\aparsystem`:

### Development Mode:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build:
```bash
npm run build
npm run start
```
