import fs from 'fs';
import path from 'path';
import { RepairTicket, Product, PCPart, AMCInquiry, ServiceInquiry, PCBuildInquiry } from './types';

interface DatabaseSchema {
  tickets: RepairTicket[];
  products: Product[];
  pcParts: PCPart[];
  amcInquiries: AMCInquiry[];
  serviceInquiries?: ServiceInquiry[];
  pcBuilds?: PCBuildInquiry[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'store.json');

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Dell Latitude 5440 Business Laptop',
    slug: 'dell-latitude-5440',
    brand: 'Dell',
    category: 'business-laptops',
    condition: 'Brand New',
    price: 68900,
    originalPrice: 78000,
    inStock: true,
    warranty: '3 Years Dell ProSupport Onsite',
    rating: 4.8,
    reviewCount: 34,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80',
    featured: true,
    specs: {
      processor: '13th Gen Intel Core i5-1335U (10 Cores, up to 4.60 GHz)',
      ram: '16GB DDR5 4800MHz (Upgradable to 64GB)',
      storage: '512GB PCIe NVMe M.2 SSD',
      graphics: 'Intel Iris Xe Graphics',
      display: '14.0" FHD (1920x1080) Anti-Glare 250 nits',
      os: 'Windows 11 Pro Genuine 64-bit',
      weight: '1.36 kg'
    },
    features: [
      'Enterprise TPM 2.0 Security & Fingerprint Sensor',
      'ExpressCharge boost up to 80% in 60 mins',
      'Dual Thunderbolt 4 / USB-C with Power Delivery',
      'Military Grade MIL-STD 810H durability'
    ]
  },
  {
    id: 'prod-2',
    name: 'Lenovo ThinkPad T14 Gen 4 Workhorse',
    slug: 'lenovo-thinkpad-t14-gen-4',
    brand: 'Lenovo',
    category: 'business-laptops',
    condition: 'Brand New',
    price: 84500,
    originalPrice: 94000,
    inStock: true,
    warranty: '3 Years Lenovo Premier Support',
    rating: 4.9,
    reviewCount: 52,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
    featured: true,
    specs: {
      processor: 'AMD Ryzen 7 PRO 7840U (8 Cores, 16 Threads, up to 5.1 GHz)',
      ram: '32GB LPDDR5x 6400MHz',
      storage: '1TB NVMe PCIe Gen4 Performance SSD',
      graphics: 'Integrated AMD Radeon 780M',
      display: '14" WUXGA (1920x1200) IPS, 400 nits, Low Power, 100% sRGB',
      os: 'Windows 11 Pro 64-bit',
      weight: '1.32 kg'
    },
    features: [
      'Legendary Spill-resistant ThinkPad Keyboard with TrackPoint',
      'FHD IR Hybrid Webcam with Privacy Shutter',
      'Wi-Fi 6E + Bluetooth 5.3 + Gigabit Ethernet',
      'Long-life 52.5Wh battery with rapid charge'
    ]
  },
  {
    id: 'prod-3',
    name: 'HP EliteBook 840 G10 Enterprise Laptop',
    slug: 'hp-elitebook-840-g10',
    brand: 'HP',
    category: 'business-laptops',
    condition: 'Brand New',
    price: 79900,
    originalPrice: 89000,
    inStock: true,
    warranty: '3 Years HP Onsite Warranty',
    rating: 4.7,
    reviewCount: 29,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
    featured: false,
    specs: {
      processor: 'Intel Core i7-1355U (10 Cores, up to 5.0 GHz)',
      ram: '16GB DDR5 5200MHz',
      storage: '1TB PCIe NVMe SSD',
      graphics: 'Intel Iris Xe Graphics',
      display: '14" diagonal, WUXGA (1920 x 1200), IPS, anti-glare, 400 nits',
      os: 'Windows 11 Pro Genuine',
      weight: '1.36 kg'
    },
    features: [
      'HP Wolf Pro Security Edition built-in',
      'Audio by Bang & Olufsen with dual stereo speakers',
      '5MP IR camera with auto-framing',
      'Precision aluminum CNC chassis'
    ]
  },
  {
    id: 'prod-4',
    name: 'Apple MacBook Pro 14" (M3 Pro Chip)',
    slug: 'apple-macbook-pro-14-m3-pro',
    brand: 'Apple',
    category: 'workstations',
    condition: 'Brand New',
    price: 194900,
    originalPrice: 199900,
    inStock: true,
    warranty: '1 Year Apple Official Warranty (AppleCare+ Available)',
    rating: 5.0,
    reviewCount: 41,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
    featured: true,
    specs: {
      processor: 'Apple M3 Pro (11-core CPU with 5 performance cores and 6 efficiency cores)',
      ram: '18GB Unified Memory',
      storage: '512GB High-speed SSD',
      graphics: '14-core GPU, Hardware-accelerated ray tracing',
      display: '14.2" Liquid Retina XDR (3024x1964), 120Hz ProMotion, 1600 nits peak',
      os: 'macOS Sonoma',
      weight: '1.61 kg'
    },
    features: [
      'Industry-leading battery life up to 18 hours',
      'Six-speaker sound system with force-cancelling woofers',
      'HDMI port, SDXC card slot, MagSafe 3, 3x Thunderbolt 4',
      'Studio-quality three-mic array'
    ]
  },
  {
    id: 'prod-5',
    name: 'ASUS ROG Strix G16 High-Performance Gaming Rig',
    slug: 'asus-rog-strix-g16',
    brand: 'ASUS',
    category: 'gaming-laptops',
    condition: 'Brand New',
    price: 139900,
    originalPrice: 154000,
    inStock: true,
    warranty: '2 Years ASUS International Warranty',
    rating: 4.8,
    reviewCount: 68,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=80',
    featured: true,
    specs: {
      processor: '14th Gen Intel Core i7-14650HX (16 Cores, 24 Threads, up to 5.2 GHz)',
      ram: '16GB DDR5 5600MHz (Dual Channel, Expandable to 64GB)',
      storage: '1TB PCIe 4.0 NVMe M.2 SSD',
      graphics: 'NVIDIA GeForce RTX 4060 8GB GDDR6 (140W Max TGP)',
      display: '16" FHD+ 165Hz IPS, 100% sRGB, Dolby Vision, G-Sync',
      os: 'Windows 11 Home + MS Office 2021',
      weight: '2.50 kg'
    },
    features: [
      'ROG Intelligent Cooling with Liquid Metal & Tri-Fan Tech',
      'MUX Switch + NVIDIA Advanced Optimus',
      'Per-Key RGB Backlit Keyboard',
      '90Wh high capacity battery with 100W Type-C fast charging'
    ]
  },
  {
    id: 'prod-6',
    name: 'Dell Latitude 7490 (Certified Refurbished Grade A++)',
    slug: 'dell-latitude-7490-refurbished',
    brand: 'Dell',
    category: 'refurbished-laptops',
    condition: 'Certified Refurbished (Grade A++)',
    price: 24500,
    originalPrice: 65000,
    inStock: true,
    warranty: '1 Year Apar System Full Replacement Warranty',
    rating: 4.9,
    reviewCount: 112,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80',
    featured: true,
    specs: {
      processor: 'Intel Core i5-8350U Quad-Core (up to 3.60 GHz, 6MB Cache)',
      ram: '16GB DDR4 High-Speed RAM',
      storage: '512GB M.2 NVMe SSD (Brand New Micron/Kingston)',
      graphics: 'Intel UHD Graphics 620',
      display: '14.0" Anti-Glare Full HD (1920x1080) IPS',
      os: 'Windows 11 Pro Genuine Activated',
      weight: '1.40 kg'
    },
    features: [
      '40-Point Rigorous Hardware & Thermal Inspection Passed',
      '100% Healthy Battery Pack (Minimum 3.5 - 5 Hours backup)',
      'Free Apar System Laptop Backpack & Wireless Mouse',
      'Zero scratches on screen, premium carbon fiber lid'
    ]
  },
  {
    id: 'prod-7',
    name: 'Lenovo ThinkPad X1 Carbon Gen 7 (Certified Refurbished)',
    slug: 'lenovo-thinkpad-x1-carbon-gen7-refurbished',
    brand: 'Lenovo',
    category: 'refurbished-laptops',
    condition: 'Certified Refurbished (Grade A++)',
    price: 36900,
    originalPrice: 115000,
    inStock: true,
    warranty: '1 Year Apar System Full Replacement Warranty',
    rating: 5.0,
    reviewCount: 78,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
    featured: true,
    specs: {
      processor: 'Intel Core i7-8665U vPro (Quad-Core, up to 4.80 GHz)',
      ram: '16GB LPDDR3 RAM',
      storage: '512GB Ultra-Fast NVMe SSD',
      graphics: 'Intel UHD 620 Graphics',
      display: '14" FHD IPS Anti-Glare Low Power 400 nits',
      os: 'Windows 11 Pro Genuine',
      weight: '1.08 kg'
    },
    features: [
      'Ultra-featherweight 1.08kg Carbon-fiber reinforced chassis',
      'Dolby Atmos 4-speaker acoustic sound system',
      'RapidCharge 80% in 1 hour',
      'Dual Thunderbolt 3 ports'
    ]
  },
  {
    id: 'prod-8',
    name: 'Apar Pro Workstation Tower (Core i9-14900K / RTX 4080 Super)',
    slug: 'apar-pro-workstation-i9-rtx4080',
    brand: 'Apar System Custom',
    category: 'workstations',
    condition: 'Brand New',
    price: 248000,
    originalPrice: 265000,
    inStock: true,
    warranty: '3 Years Full Apar Comprehensive Hardware Warranty & Onsite AMC',
    rating: 5.0,
    reviewCount: 19,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800&auto=format&fit=crop&q=80',
    featured: true,
    specs: {
      processor: 'Intel Core i9-14900K (24 Cores, 32 Threads, up to 6.0 GHz)',
      ram: '64GB (2x32GB) DDR5 6000MHz Corsair Vengeance',
      storage: '2TB Samsung 990 PRO NVMe Gen4 (7,450 MB/s)',
      graphics: 'NVIDIA GeForce RTX 4080 Super 16GB GDDR6X',
      display: 'Supports up to 4x 4K/8K Monitors',
      os: 'Windows 11 Pro 64-bit Workstation Edition',
      weight: '16.5 kg'
    },
    features: [
      '360mm AIO Liquid Cooling with 24-hour stress testing passed',
      '850W 80 Plus Gold Modular Power Supply',
      'Tuned for Blender, Premiere Pro, DaVinci, AutoCAD & AI workloads',
      'Zero-bloatware clean enterprise image'
    ]
  }
];

const INITIAL_TICKETS: RepairTicket[] = [
  {
    id: 'APAR-7841',
    customerName: 'Rajesh Sharma',
    customerPhone: '+91 98201 44521',
    customerEmail: 'rajesh.sharma@techcorp.in',
    serviceType: 'WALK_IN',
    deviceType: 'Laptop',
    brand: 'Dell',
    model: 'Latitude 7420',
    serialNumber: 'DL7420-9941X',
    issueCategory: 'Motherboard Chip-Level Repair',
    problemDescription: 'Device suddenly shut down during presentation; no power LED, no response to charger.',
    currentStatus: 'REPAIRING',
    technicianAssigned: 'Suresh Kumar (Senior Chip-Level Engineer)',
    technicianNotes: 'Thermal camera diagnostics showed short circuit on primary 19V rail near charging MOSFET PQ201. Replaced blown capacitor and diode. Conducting power cycle testing.',
    costEstimate: 3800,
    advancePaid: 1000,
    createdAt: '2026-11-10T11:30:00Z',
    estimatedDeliveryDate: '2026-11-13T17:00:00Z',
    timeline: [
      {
        stage: 'CHECKED_IN',
        title: 'Device Checked In & Physical Inspection',
        description: 'Received at Apar Service Center Counter #2. Physical condition noted (minor base scuffs, intact screen).',
        timestamp: '2026-11-10 11:30 AM',
        completed: true
      },
      {
        stage: 'DIAGNOSIS',
        title: 'Hardware & Microscopic Diagnosis',
        description: 'Board stripped down and probed under microscope. Fault isolated to motherboard power rail.',
        timestamp: '2026-11-10 03:45 PM',
        completed: true
      },
      {
        stage: 'WAITING_APPROVAL',
        title: 'Quote Approved by Customer',
        description: 'Customer approved chip-level repair estimate of Rs. 3,800 via WhatsApp approval.',
        timestamp: '2026-11-11 10:15 AM',
        completed: true
      },
      {
        stage: 'REPAIRING',
        title: 'Micro-Soldering & Component Replacement',
        description: 'Hot-air rework station used to replace PQ201 MOSFET and bypass capacitor. Voltage rails stabilized.',
        timestamp: '2026-11-11 04:30 PM',
        completed: true
      },
      {
        stage: 'QC_TESTING',
        title: 'Stress Testing & Quality Control',
        description: 'Run 12-hour AIDA64 stress test, battery charging/discharging test, and keyboard diagnostics.',
        timestamp: 'Pending',
        completed: false
      },
      {
        stage: 'READY_FOR_DELIVERY',
        title: 'Sanitization & Ready for Handover',
        description: 'Device will be packaged with test report and 90-day warranty card.',
        timestamp: 'Pending',
        completed: false
      }
    ]
  },
  {
    id: 'APAR-8293',
    customerName: 'Priya Mehra',
    customerPhone: '+91 97112 33490',
    customerEmail: 'priya.mehra@gmail.com',
    serviceType: 'DOORSTEP_PICKUP',
    pickupAddress: 'Flat 402, Green Glen Layout, Bellandur, Bangalore',
    deviceType: 'Laptop',
    brand: 'Apple',
    model: 'MacBook Air M1 (2020)',
    serialNumber: 'C02F94J8Q05N',
    issueCategory: 'Liquid Spill & Ultrasonic Cleaning',
    problemDescription: 'Accidental coffee spill on top keyboard area 2 days ago. Trackpad erratic, keyboard keys sticky.',
    currentStatus: 'DIAGNOSIS',
    technicianAssigned: 'Amit Patel (Apple Certified Technician)',
    technicianNotes: 'Liquid contact indicators (LCI) tripped red under trackpad and battery connector. Board immersed in ultrasonic bath with specialized electronics cleaning solvent.',
    costEstimate: 4500,
    advancePaid: 0,
    createdAt: '2026-11-11T14:10:00Z',
    estimatedDeliveryDate: '2026-11-14T15:00:00Z',
    timeline: [
      {
        stage: 'CHECKED_IN',
        title: 'Doorstep Pickup Completed',
        description: 'Courier agent collected sealed security pouch from customer residence.',
        timestamp: '2026-11-11 02:10 PM',
        completed: true
      },
      {
        stage: 'DIAGNOSIS',
        title: 'Ultrasonic Bath & Drying Chamber',
        description: 'Board undergoing specialized dehydration treatment to prevent permanent copper corrosion.',
        timestamp: '2026-11-11 05:20 PM',
        completed: true
      },
      {
        stage: 'WAITING_APPROVAL',
        title: 'Detailed Inspection & Quotation',
        description: 'Testing keys and logic board post-cleaning to provide final estimate.',
        timestamp: 'Pending',
        completed: false
      },
      {
        stage: 'REPAIRING',
        title: 'Trackpad Assembly Rework',
        description: 'Pending quote approval.',
        timestamp: 'Pending',
        completed: false
      },
      {
        stage: 'QC_TESTING',
        title: 'Thermal & Apple Hardware Diagnostics',
        description: 'Pending',
        timestamp: 'Pending',
        completed: false
      },
      {
        stage: 'READY_FOR_DELIVERY',
        title: 'Doorstep Drop Dispatch',
        description: 'Pending',
        timestamp: 'Pending',
        completed: false
      }
    ]
  },
  {
    id: 'APAR-9104',
    customerName: 'Nexus Global Solutions (Mr. Vikas Rao)',
    customerPhone: '+91 99805 11200',
    customerEmail: 'it-support@nexusglobal.com',
    serviceType: 'WALK_IN',
    deviceType: 'Laptop',
    brand: 'Lenovo',
    model: 'ThinkPad L14 Gen 2 (5 Units Batch)',
    serialNumber: 'PF2K8812 - PF2K8816',
    issueCategory: 'SSD & RAM Performance Upgrade',
    problemDescription: 'Corporate fleet upgrade: Upgrade from 256GB SATA SSD + 8GB to 1TB NVMe PCIe + 16GB DDR4 with OS cloning.',
    currentStatus: 'READY_FOR_DELIVERY',
    technicianAssigned: 'Karthik N. (Enterprise Services)',
    technicianNotes: 'All 5 machines upgraded with Kingston Fury 3200MHz RAM and Crucial P3 Plus 1TB Gen4 NVMe. Cloned bit-for-bit with corporate BitLocker intact.',
    costEstimate: 29500,
    advancePaid: 15000,
    createdAt: '2026-11-09T09:00:00Z',
    estimatedDeliveryDate: '2026-11-12T12:00:00Z',
    timeline: [
      {
        stage: 'CHECKED_IN',
        title: 'Batch Received Under Corporate Account',
        description: '5 units logged with corporate asset tags.',
        timestamp: '2026-11-09 09:00 AM',
        completed: true
      },
      {
        stage: 'DIAGNOSIS',
        title: 'SMART Health & Hardware Audit',
        description: 'Verified battery health, memory slots, and cooling fin cleanliness.',
        timestamp: '2026-11-09 11:30 AM',
        completed: true
      },
      {
        stage: 'WAITING_APPROVAL',
        title: 'Corporate PO Received',
        description: 'PO #NX-2026-887 verified for commercial invoicing.',
        timestamp: '2026-11-09 02:00 PM',
        completed: true
      },
      {
        stage: 'REPAIRING',
        title: 'Hardware Upgrade & Sector Cloning',
        description: 'High-speed hardware duplication completed without data loss.',
        timestamp: '2026-11-10 01:00 PM',
        completed: true
      },
      {
        stage: 'QC_TESTING',
        title: 'MemTest86 & CrystalDiskMark Audit',
        description: 'All 5 units clocked 3500+ MB/s read speeds, 0 memory errors.',
        timestamp: '2026-11-11 11:00 AM',
        completed: true
      },
      {
        stage: 'READY_FOR_DELIVERY',
        title: 'Packed & Ready for Handover',
        description: 'Ready at Apar Central Service Hub with GST Invoice and warranty certificates.',
        timestamp: '2026-11-11 04:00 PM',
        completed: true
      }
    ]
  }
];

const INITIAL_PARTS: PCPart[] = [
  // Processors (Basic Home/Office -> Enterprise)
  {
    id: 'cpu-basic-i3',
    type: 'cpu',
    brand: 'Intel',
    name: 'Intel Core i3-12100 (4 Cores, 8 Threads, up to 4.3 GHz)',
    price: 9800,
    wattage: 60,
    socket: 'LGA1700',
    specDetails: 'Includes Intel UHD 730 Graphics & Stock Cooler — Ideal for Home, Tally & Office'
  },
  {
    id: 'cpu-basic-r5',
    type: 'cpu',
    brand: 'AMD',
    name: 'AMD Ryzen 5 5600G (6 Cores, 12 Threads, Radeon Graphics)',
    price: 12200,
    wattage: 65,
    socket: 'AM4',
    specDetails: 'Built-in Radeon Vega 7 Graphics & Wraith Cooler — Great for Office & Light Editing'
  },
  {
    id: 'cpu-basic-i5',
    type: 'cpu',
    brand: 'Intel',
    name: 'Intel Core i5-12400 (6 Cores, 12 Threads, up to 4.4 GHz)',
    price: 14500,
    wattage: 65,
    socket: 'LGA1700',
    specDetails: 'Includes Intel UHD 730 Graphics & Stock Cooler — Fast Multitasking & Coding'
  },
  {
    id: 'cpu-1',
    type: 'cpu',
    brand: 'Intel',
    name: 'Intel Core i5-14600K (14 Cores, 20 Threads, up to 5.3 GHz)',
    price: 28900,
    wattage: 180,
    socket: 'LGA1700',
    specDetails: '6 P-cores + 8 E-cores, UHD Graphics 770, PCIe 5.0 & DDR5 support'
  },
  {
    id: 'cpu-2',
    type: 'cpu',
    brand: 'Intel',
    name: 'Intel Core i7-14700K (20 Cores, 28 Threads, up to 5.6 GHz)',
    price: 39500,
    wattage: 250,
    socket: 'LGA1700',
    specDetails: '8 P-cores + 12 E-cores, 33MB Intel Smart Cache, Extreme multitasking'
  },
  {
    id: 'cpu-3',
    type: 'cpu',
    brand: 'AMD',
    name: 'AMD Ryzen 7 7800X3D (8 Cores, 16 Threads, 3D V-Cache)',
    price: 43900,
    wattage: 120,
    socket: 'AM5',
    specDetails: 'The #1 Gaming Processor with 96MB L3 V-Cache, up to 5.0 GHz boost'
  },
  {
    id: 'cpu-4',
    type: 'cpu',
    brand: 'AMD',
    name: 'AMD Ryzen 9 7950X (16 Cores, 32 Threads, up to 5.7 GHz)',
    price: 52900,
    wattage: 230,
    socket: 'AM5',
    specDetails: 'Ultimate 3D Rendering & CAD Workstation processor, Zen 4 architecture'
  },

  // Motherboards
  {
    id: 'mb-basic-h610',
    type: 'motherboard',
    brand: 'ASUS',
    name: 'ASUS PRIME H610M-E D4 DDR4 Motherboard',
    price: 7200,
    wattage: 30,
    socket: 'LGA1700',
    memoryType: 'DDR4',
    formFactor: 'Micro-ATX',
    specDetails: 'LGA1700, 2x DDR4 slots, 2x M.2 NVMe, Gigabit LAN, HDMI + VGA + DP'
  },
  {
    id: 'mb-basic-b550',
    type: 'motherboard',
    brand: 'MSI',
    name: 'MSI B550M PRO-VDH WiFi DDR4 Motherboard',
    price: 9800,
    wattage: 35,
    socket: 'AM4',
    memoryType: 'DDR4',
    formFactor: 'Micro-ATX',
    specDetails: 'Socket AM4, 4x DDR4 slots, Dual M.2, Built-in Wi-Fi & Bluetooth'
  },
  {
    id: 'mb-1',
    type: 'motherboard',
    brand: 'MSI',
    name: 'MSI PRO B760M-A WiFi DDR5 Motherboard',
    price: 15400,
    wattage: 35,
    socket: 'LGA1700',
    memoryType: 'DDR5',
    formFactor: 'Micro-ATX',
    specDetails: 'LGA1700, 4x DDR5 up to 6800+ MHz, 2x M.2 Gen4 slots, 2.5G LAN + Wi-Fi 6E'
  },
  {
    id: 'mb-2',
    type: 'motherboard',
    brand: 'ASUS',
    name: 'ASUS ROG STRIX Z790-E Gaming WiFi II',
    price: 46500,
    wattage: 50,
    socket: 'LGA1700',
    memoryType: 'DDR5',
    formFactor: 'ATX',
    specDetails: 'LGA1700, 18+1+2 Power Stages, PCIe 5.0 M.2 slot, Wi-Fi 7, SupremeFX Audio'
  },
  {
    id: 'mb-3',
    type: 'motherboard',
    brand: 'Gigabyte',
    name: 'Gigabyte B650 AORUS Elite AX V2 DDR5',
    price: 21500,
    wattage: 40,
    socket: 'AM5',
    memoryType: 'DDR5',
    formFactor: 'ATX',
    specDetails: 'Socket AM5 for Ryzen 7000/8000, 12+2+2 Twin Digital VRM, PCIe 5.0 M.2'
  },

  // RAM (Starting from 8GB!)
  {
    id: 'ram-basic-8d4',
    type: 'ram',
    brand: 'Crucial',
    name: 'Crucial 8GB (1x8GB) DDR4 3200MHz UDIMM',
    price: 1950,
    wattage: 5,
    memoryType: 'DDR4',
    specDetails: 'Entry-level DDR4 memory — Reliable speed for daily office, Tally & web apps'
  },
  {
    id: 'ram-basic-16d4',
    type: 'ram',
    brand: 'Corsair',
    name: 'Corsair Vengeance LPX 16GB (2x8GB) DDR4 3200MHz',
    price: 3600,
    wattage: 10,
    memoryType: 'DDR4',
    specDetails: 'Dual-channel DDR4 kit for smooth multitasking, coding & accounting'
  },
  {
    id: 'ram-basic-8d5',
    type: 'ram',
    brand: 'Crucial',
    name: 'Crucial 8GB (1x8GB) DDR5 4800MHz UDIMM',
    price: 2600,
    wattage: 5,
    memoryType: 'DDR5',
    specDetails: 'Entry DDR5 stick for modern LGA1700 / AM5 DDR5 motherboards'
  },
  {
    id: 'ram-basic-16d5',
    type: 'ram',
    brand: 'Corsair',
    name: 'Corsair Vengeance 16GB (1x16GB) DDR5 5200MHz',
    price: 4900,
    wattage: 10,
    memoryType: 'DDR5',
    specDetails: 'Next-gen DDR5 memory, expandable later with a second 16GB module'
  },
  {
    id: 'ram-1',
    type: 'ram',
    brand: 'Corsair',
    name: 'Corsair Vengeance 32GB (2x16GB) DDR5 6000MHz CL36',
    price: 9800,
    wattage: 15,
    memoryType: 'DDR5',
    specDetails: 'Intel XMP 3.0 & AMD EXPO certified, solid aluminum heatspreader'
  },
  {
    id: 'ram-2',
    type: 'ram',
    brand: 'G.Skill',
    name: 'G.Skill Ripjaws S5 64GB (2x32GB) DDR5 6000MHz CL32',
    price: 19400,
    wattage: 20,
    memoryType: 'DDR5',
    specDetails: 'Ultra-low profile design, premium ICs for heavy workstation & 4K editing'
  },

  // GPU (Integrated -> 4K)
  {
    id: 'gpu-basic-igpu',
    type: 'gpu',
    brand: 'Onboard',
    name: 'Integrated CPU Graphics (No Separate GPU Card Required)',
    price: 0,
    wattage: 0,
    specDetails: 'Uses built-in Intel UHD / AMD Radeon GPU — Ideal for Office, Billing & Browsing'
  },
  {
    id: 'gpu-basic-gt730',
    type: 'gpu',
    brand: 'ASUS',
    name: 'NVIDIA GeForce GT 730 4GB DDR3 (Basic Multi-Monitor)',
    price: 4500,
    wattage: 38,
    specDetails: 'Silent low-power card for driving multiple displays & basic CAD viewports'
  },
  {
    id: 'gpu-entry-3050',
    type: 'gpu',
    brand: 'ZOTAC',
    name: 'ZOTAC Gaming GeForce RTX 3050 6GB GDDR6',
    price: 16900,
    wattage: 70,
    specDetails: 'Entry RTX graphics for 1080p gaming, video editing & Photoshop acceleration'
  },
  {
    id: 'gpu-1',
    type: 'gpu',
    brand: 'ZOTAC',
    name: 'ZOTAC Gaming GeForce RTX 4060 Twin Edge 8GB',
    price: 29500,
    wattage: 115,
    specDetails: 'DLSS 3, 3rd Gen RT Cores, IceStorm 2.0 cooling, compact twin fan'
  },
  {
    id: 'gpu-2',
    type: 'gpu',
    brand: 'ASUS',
    name: 'ASUS TUF Gaming GeForce RTX 4070 Ti SUPER 16GB OC',
    price: 84900,
    wattage: 285,
    specDetails: '16GB GDDR6X, Military-grade capacitors, dual ball fan bearings, 1440p & 4K beast'
  },
  {
    id: 'gpu-3',
    type: 'gpu',
    brand: 'MSI',
    name: 'MSI GeForce RTX 4080 SUPER 16GB Gaming X Slim',
    price: 106000,
    wattage: 320,
    specDetails: 'TRI FROZR 3 Thermal design, TORX Fan 5.0, high-end 4K gaming & AI inference'
  },

  // Storage (250GB -> 2TB)
  {
    id: 'storage-basic-256',
    type: 'storage',
    brand: 'Crucial',
    name: 'Crucial P3 250GB PCIe 3.0 M.2 NVMe SSD (Basic OS Drive)',
    price: 2200,
    wattage: 4,
    specDetails: 'Fast boot & Windows responsiveness, ideal for office & school PCs'
  },
  {
    id: 'storage-basic-500',
    type: 'storage',
    brand: 'WD',
    name: 'WD Blue SN580 500GB PCIe 4.0 M.2 NVMe SSD',
    price: 3600,
    wattage: 4,
    specDetails: 'Up to 4,000 MB/s Read, reliable storage for daily work & apps'
  },
  {
    id: 'storage-1',
    type: 'storage',
    brand: 'Crucial',
    name: 'Crucial P3 Plus 1TB PCIe M.2 2280 NVMe SSD',
    price: 6200,
    wattage: 5,
    specDetails: 'Up to 5,000 MB/s Read, Micron Advanced 3D NAND, Gen4 speed'
  },
  {
    id: 'storage-2',
    type: 'storage',
    brand: 'Samsung',
    name: 'Samsung 990 PRO 2TB PCIe 4.0 NVMe with Heatsink',
    price: 18500,
    wattage: 8,
    specDetails: 'Up to 7,450 MB/s Read, 6,900 MB/s Write, 2GB LPDDR4 DRAM Cache, PS5 compatible'
  },

  // Power Supplies (450W -> 850W)
  {
    id: 'psu-basic-450',
    type: 'psu',
    brand: 'Corsair',
    name: 'Corsair CV450 450W 80 PLUS Bronze Power Supply',
    price: 2900,
    wattage: 450,
    specDetails: '80 PLUS Bronze certified, ideal for Basic & Office desktops'
  },
  {
    id: 'psu-basic-550',
    type: 'psu',
    brand: 'Cooler Master',
    name: 'Cooler Master MWE 550W 80 PLUS Bronze V2',
    price: 4100,
    wattage: 550,
    specDetails: 'DC-to-DC circuit design, quiet 120mm HDB fan, great for entry GPUs'
  },
  {
    id: 'psu-1',
    type: 'psu',
    brand: 'DeepCool',
    name: 'DeepCool PM750D 750W 80 PLUS Gold Power Supply',
    price: 6400,
    wattage: 750,
    specDetails: '80 PLUS Gold certified, Japanese bulk capacitor, 120mm silent hydro-bearing fan'
  },
  {
    id: 'psu-2',
    type: 'psu',
    brand: 'Corsair',
    name: 'Corsair RM850e 850W ATX 3.0 & PCIe 5.0 Fully Modular',
    price: 10900,
    wattage: 850,
    specDetails: 'Native 12VHPWR cable for RTX 40-series, 80 PLUS Gold, Cybenetics Platinum'
  },

  // Cabinets
  {
    id: 'case-basic-office',
    type: 'case',
    brand: 'Apar Build',
    name: 'Apar ValueDesk Compact Micro-ATX Office Cabinet',
    price: 1850,
    wattage: 5,
    formFactor: 'Micro-ATX',
    specDetails: 'Clean matte-black professional office chassis with front USB 3.0 & audio'
  },
  {
    id: 'case-entry-mesh',
    type: 'case',
    brand: 'Ant Esports',
    name: 'Ant Esports ICE-110 Mid-Tower Mesh (3x Fans)',
    price: 3100,
    wattage: 8,
    formFactor: 'ATX',
    specDetails: 'Budget airflow mid-tower supporting ATX/mATX boards & acrylic side view'
  },
  {
    id: 'case-1',
    type: 'case',
    brand: 'Apar Build',
    name: 'Apar MasterAir 500 Mesh High-Airflow Mid-Tower',
    price: 4900,
    wattage: 10,
    formFactor: 'ATX',
    specDetails: 'Full mesh front panel, 4x pre-installed 120mm ARGB fans, tempered glass side panel'
  },
  {
    id: 'case-2',
    type: 'case',
    brand: 'Lian Li',
    name: 'Lian Li O11 Dynamic EVO Dual-Chamber Premium Case',
    price: 14500,
    wattage: 0,
    formFactor: 'ATX',
    specDetails: 'Dual-chamber design, support for multiple 360mm radiators, showcase aesthetic'
  },

  // Cooling
  {
    id: 'cooler-basic-stock',
    type: 'cooler',
    brand: 'Intel / AMD',
    name: 'Included Original Box Cooler (Stock Cooling)',
    price: 0,
    wattage: 5,
    specDetails: 'Factory-included air cooler bundled with i3-12100, i5-12400 & Ryzen 5600G'
  },
  {
    id: 'cooler-entry-ag400',
    type: 'cooler',
    brand: 'DeepCool',
    name: 'DeepCool AG400 120mm Single-Tower Air Cooler',
    price: 1850,
    wattage: 8,
    specDetails: 'Quiet 4-heatpipe upgrade over stock cooler for lower temps under load'
  },
  {
    id: 'cooler-1',
    type: 'cooler',
    brand: 'DeepCool',
    name: 'DeepCool AG620 Dual-Tower CPU Air Cooler (260W TDP)',
    price: 3800,
    wattage: 10,
    specDetails: '6 advanced heat pipes, dual 120mm PWM fans, supports LGA1700 & AM5'
  },
  {
    id: 'cooler-2',
    type: 'cooler',
    brand: 'Lian Li',
    name: 'Lian Li Galahad II Trinity 360mm ARGB AIO Liquid Cooler',
    price: 12900,
    wattage: 15,
    specDetails: '360mm radiator, custom pump block with 3 interchangeable lids, daisy-chain fans'
  }
];

const INITIAL_AMC: AMCInquiry[] = [
  {
    id: 'AMC-101',
    companyName: 'Vertex Financial Services',
    contactPerson: 'Sanjay Deshmukh',
    email: 'sanjay@vertexfin.com',
    phone: '+91 98450 77123',
    location: 'Indiranagar, Bangalore',
    systemCount: 35,
    plan: 'Business Pro',
    status: 'PROPOSAL_SENT',
    createdAt: '2026-11-08T10:00:00Z'
  }
];

let memoryDb: DatabaseSchema | null = null;

function ensureDatabase(): DatabaseSchema {
  if (memoryDb) {
    return memoryDb;
  }

  const initialData: DatabaseSchema = {
    tickets: INITIAL_TICKETS,
    products: INITIAL_PRODUCTS,
    pcParts: INITIAL_PARTS,
    amcInquiries: INITIAL_AMC,
    serviceInquiries: [],
    pcBuilds: []
  };

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE)) {
      try {
        fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
      } catch {
        // Filesystem is read-only (e.g. Vercel serverless)
      }
      memoryDb = initialData;
      return initialData;
    }

    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as DatabaseSchema;
    if (!parsed.serviceInquiries) {
      parsed.serviceInquiries = [];
    }
    if (!parsed.pcBuilds) {
      parsed.pcBuilds = [];
    }
    // Keep pcParts ordered basic-to-pro while preserving any custom parts added manually
    const knownIds = new Set(INITIAL_PARTS.map(p => p.id));
    const extraParts = (parsed.pcParts || []).filter(p => !knownIds.has(p.id));
    parsed.pcParts = [...INITIAL_PARTS, ...extraParts];
    memoryDb = parsed;
    return parsed;
  } catch {
    memoryDb = initialData;
    return initialData;
  }
}

function saveDatabase(data: DatabaseSchema): void {
  memoryDb = data;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    // Graceful fallback for read-only serverless runtimes like Vercel
    console.warn('Filesystem write bypassed on read-only runtime; data preserved in memory:', err);
  }
}

export const db = {
  // Tickets
  getTickets: (): RepairTicket[] => {
    return ensureDatabase().tickets;
  },

  getTicketById: (id: string): RepairTicket | undefined => {
    const cleanId = id.trim().toUpperCase();
    return ensureDatabase().tickets.find(
      t => t.id.toUpperCase() === cleanId || t.customerPhone.replace(/\D/g, '').includes(cleanId.replace(/\D/g, ''))
    );
  },

  createTicket: (data: Omit<RepairTicket, 'id' | 'createdAt' | 'timeline' | 'currentStatus'>): RepairTicket => {
    const current = ensureDatabase();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newId = `APAR-${randomSuffix}`;
    const nowStr = new Date().toISOString();
    
    const newTicket: RepairTicket = {
      ...data,
      id: newId,
      currentStatus: 'CHECKED_IN',
      createdAt: nowStr,
      timeline: [
        {
          stage: 'CHECKED_IN',
          title: 'Service Request Registered',
          description: data.serviceType === 'DOORSTEP_PICKUP' 
            ? `Doorstep pickup scheduled at: ${data.pickupAddress || 'Customer Address'}`
            : 'Service booking created. Please bring device to Apar Service Hub.',
          timestamp: new Date().toLocaleString(),
          completed: true
        },
        {
          stage: 'DIAGNOSIS',
          title: 'Initial Diagnostic & Hardware Audit',
          description: 'Technician will run board-level testing.',
          timestamp: 'Scheduled',
          completed: false
        },
        {
          stage: 'WAITING_APPROVAL',
          title: 'Quotation Approval',
          description: 'Awaiting customer authorization on estimate.',
          timestamp: 'Pending',
          completed: false
        },
        {
          stage: 'REPAIRING',
          title: 'Component Repair / Part Replacement',
          description: 'Chip-level engineer will repair device using OEM spares.',
          timestamp: 'Pending',
          completed: false
        },
        {
          stage: 'QC_TESTING',
          title: 'Stress Testing & Quality Certification',
          description: 'Thermal, display, and benchmark diagnostics.',
          timestamp: 'Pending',
          completed: false
        },
        {
          stage: 'READY_FOR_DELIVERY',
          title: 'Sanitization & Handover',
          description: 'Device packaged with warranty certificate.',
          timestamp: 'Pending',
          completed: false
        }
      ]
    };

    current.tickets.unshift(newTicket);
    saveDatabase(current);
    return newTicket;
  },

  updateTicketStatus: (id: string, status: RepairTicket['currentStatus'], notes?: string): RepairTicket | null => {
    const current = ensureDatabase();
    const index = current.tickets.findIndex(t => t.id.toUpperCase() === id.trim().toUpperCase());
    if (index === -1) return null;

    current.tickets[index].currentStatus = status;
    if (notes) {
      current.tickets[index].technicianNotes = notes;
    }

    // Mark timeline stage as completed
    current.tickets[index].timeline = current.tickets[index].timeline.map(item => {
      if (item.stage === status) {
        return {
          ...item,
          completed: true,
          timestamp: new Date().toLocaleString(),
          description: notes ? `${item.description} - Update: ${notes}` : item.description
        };
      }
      return item;
    });

    saveDatabase(current);
    return current.tickets[index];
  },

  // Products
  getProducts: (category?: string, brand?: string): Product[] => {
    let prods = ensureDatabase().products;
    if (category && category !== 'all') {
      prods = prods.filter(p => p.category === category);
    }
    if (brand && brand !== 'all') {
      prods = prods.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
    }
    return prods;
  },

  getProductBySlug: (slug: string): Product | undefined => {
    return ensureDatabase().products.find(p => p.slug === slug || p.id === slug);
  },

  // PC Parts
  getPCParts: (type?: PCPart['type']): PCPart[] => {
    const parts = ensureDatabase().pcParts;
    if (type) {
      return parts.filter(p => p.type === type);
    }
    return parts;
  },

  // AMC Inquiries
  createAMCInquiry: (data: Omit<AMCInquiry, 'id' | 'createdAt' | 'status'>): AMCInquiry => {
    const current = ensureDatabase();
    const newInquiry: AMCInquiry = {
      ...data,
      id: `AMC-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      status: 'PENDING'
    };
    current.amcInquiries.unshift(newInquiry);
    saveDatabase(current);
    return newInquiry;
  },

  getAMCInquiries: (): AMCInquiry[] => {
    return ensureDatabase().amcInquiries;
  },

  // Service Inquiries (Frictionless booking without ticket numbers)
  createServiceInquiry: (data: Omit<ServiceInquiry, 'id' | 'createdAt' | 'status'>): ServiceInquiry => {
    const current = ensureDatabase();
    if (!current.serviceInquiries) {
      current.serviceInquiries = [];
    }
    const newInquiry: ServiceInquiry = {
      ...data,
      id: `INQ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'NEW'
    };
    current.serviceInquiries.unshift(newInquiry);
    saveDatabase(current);
    return newInquiry;
  },

  getServiceInquiries: (): ServiceInquiry[] => {
    const current = ensureDatabase();
    return current.serviceInquiries || [];
  },

  // Custom PC Build Inquiries
  createPCBuildInquiry: (data: Omit<PCBuildInquiry, 'id' | 'createdAt' | 'status'>): PCBuildInquiry => {
    const current = ensureDatabase();
    if (!current.pcBuilds) {
      current.pcBuilds = [];
    }
    const newBuild: PCBuildInquiry = {
      ...data,
      id: `BUILD-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'NEW'
    };
    current.pcBuilds.unshift(newBuild);
    saveDatabase(current);
    return newBuild;
  },

  getPCBuildInquiries: (): PCBuildInquiry[] => {
    const current = ensureDatabase();
    return current.pcBuilds || [];
  }
};
