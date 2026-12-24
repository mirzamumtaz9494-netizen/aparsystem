export type RepairStatus = 
  | 'CHECKED_IN'
  | 'DIAGNOSIS'
  | 'WAITING_APPROVAL'
  | 'REPAIRING'
  | 'QC_TESTING'
  | 'READY_FOR_DELIVERY'
  | 'DELIVERED';

export interface RepairTimelineItem {
  stage: RepairStatus;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
}

export interface RepairTicket {
  id: string; // e.g. APAR-7841
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  serviceType: 'WALK_IN' | 'DOORSTEP_PICKUP';
  pickupAddress?: string;
  deviceType: 'Laptop' | 'Desktop' | 'All-in-One' | 'Workstation';
  brand: string;
  model: string;
  serialNumber?: string;
  issueCategory: string;
  problemDescription: string;
  currentStatus: RepairStatus;
  technicianAssigned: string;
  technicianNotes?: string;
  costEstimate: number;
  advancePaid: number;
  createdAt: string;
  estimatedDeliveryDate: string;
  timeline: RepairTimelineItem[];
}

export interface ServiceInquiry {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  serviceType: 'WALK_IN' | 'DOORSTEP_PICKUP';
  pickupAddress?: string;
  deviceType: string;
  brand: string;
  model?: string;
  serialNumber?: string;
  issueCategory: string;
  problemDescription: string;
  status: 'NEW' | 'CONTACTED' | 'SCHEDULED';
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: 'business-laptops' | 'gaming-laptops' | 'refurbished-laptops' | 'workstations' | 'all-in-one' | 'desktops';
  condition: 'Brand New' | 'Certified Refurbished (Grade A++)' | 'Open Box';
  price: number;
  originalPrice?: number;
  inStock: boolean;
  warranty: string;
  rating: number;
  reviewCount: number;
  image: string;
  featured?: boolean;
  specs: {
    processor: string;
    ram: string;
    storage: string;
    graphics: string;
    display?: string;
    os: string;
    weight?: string;
  };
  features: string[];
}

export interface PCPart {
  id: string;
  type: 'cpu' | 'motherboard' | 'ram' | 'gpu' | 'storage' | 'psu' | 'case' | 'cooler';
  name: string;
  brand: string;
  price: number;
  wattage: number;
  socket?: string; // e.g. LGA1700, AM4, AM5
  memoryType?: 'DDR4' | 'DDR5';
  formFactor?: string; // ATX, Micro-ATX
  specDetails: string;
  image?: string;
}

export interface PCBuildInquiry {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  parts: {
    category: string;
    name: string;
    brand: string;
    price: number;
  }[];
  totalPrice: number;
  estimatedWatts: number;
  status: 'NEW' | 'CONTACTED';
  createdAt: string;
}

export interface AMCInquiry {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
  systemCount: number;
  plan: 'Standard' | 'Business Pro' | 'Enterprise 24/7';
  status: 'PENDING' | 'CONTACTED' | 'PROPOSAL_SENT';
  createdAt: string;
}
