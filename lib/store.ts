import type { AppState, Parcel, Truck, User, Contact } from './types'

const STORAGE_KEY = 'parcel-tracker-app'

// Default data
const defaultUsers: User[] = [
  { id: 'owner-1', name: 'Owner', role: 'OWNER', pin: '1234' },
  { id: 'staff-1', name: 'Staff 1', role: 'STAFF', pin: '5678' },
  { id: 'staff-2', name: 'Staff 2', role: 'STAFF', pin: '9012' },
]

const defaultTrucks: Truck[] = [
  { id: 'truck-1', name: 'Truck 1', status: 'AT_CITY1', currentLoad: [] },
  { id: 'truck-2', name: 'Truck 2', status: 'AT_CITY2', currentLoad: [] },
]

// Default contacts list
const defaultContacts: Contact[] = [
  // Raipur contacts (senders)
  { id: 'contact-1', name: 'Ramesh', phone: '9876543210', address: 'Pandri, Raipur', city: 'RAIPUR' },
  { id: 'contact-2', name: 'Raj Kumar', phone: '9823456789', address: 'Telibandha, Raipur', city: 'RAIPUR' },
  { id: 'contact-3', name: 'Priya Singh', phone: '9812345678', address: 'Shankar Nagar, Raipur', city: 'RAIPUR' },
  { id: 'contact-4', name: 'Vikram Patel', phone: '9834567890', address: 'Fafadih, Raipur', city: 'RAIPUR' },
  { id: 'contact-5', name: 'Anita Reddy', phone: '9845678901', address: 'Samta Colony, Raipur', city: 'RAIPUR' },
  { id: 'contact-6', name: 'Sanjay Rao', phone: '9856789012', address: 'Devendra Nagar, Raipur', city: 'RAIPUR' },
  
  // Khariar contacts (receivers)
  { id: 'contact-7', name: 'Suresh', phone: '9876543211', address: 'Main Market, Khariar', city: 'KHARIAR' },
  { id: 'contact-8', name: 'Amit Sharma', phone: '9867890123', address: 'Station Road, Khariar', city: 'KHARIAR' },
  { id: 'contact-9', name: 'Neha Gupta', phone: '9878901234', address: 'Gandhi Chowk, Khariar', city: 'KHARIAR' },
  { id: 'contact-10', name: 'Rohit Verma', phone: '9889012345', address: 'Industrial Area, Khariar', city: 'KHARIAR' },
  { id: 'contact-11', name: 'Deepak Mishra', phone: '9890123456', address: 'Bus Stand Road, Khariar', city: 'KHARIAR' },
  { id: 'contact-12', name: 'Kavita Das', phone: '9801234567', address: 'College Road, Khariar', city: 'KHARIAR' },
]

// Generate sample parcels
function generateSampleParcels(): Parcel[] {
  const parcels: Parcel[] = []
  const statuses: Array<{ status: Parcel['status']; location: Parcel['location']; truckId: string | null }> = [
    { status: 'RECEIVED', location: 'CITY1_GARAGE', truckId: null },
    { status: 'RECEIVED', location: 'CITY1_GARAGE', truckId: null },
    { status: 'RECEIVED', location: 'CITY1_GARAGE', truckId: null },
    { status: 'RECEIVED', location: 'CITY1_GARAGE', truckId: null },
    { status: 'RECEIVED', location: 'CITY1_GARAGE', truckId: null },
    { status: 'LOADED', location: 'TRUCK', truckId: 'truck-1' },
    { status: 'LOADED', location: 'TRUCK', truckId: 'truck-1' },
    { status: 'IN_TRANSIT', location: 'TRUCK', truckId: 'truck-1' },
    { status: 'UNLOADED', location: 'CITY2_GARAGE', truckId: null },
    { status: 'UNLOADED', location: 'CITY2_GARAGE', truckId: null },
    { status: 'DELIVERED', location: 'DELIVERED', truckId: null },
    { status: 'DELIVERED', location: 'DELIVERED', truckId: null },
  ]

  const names = [
    { sender: 'Raj Kumar', receiver: 'Amit Sharma' },
    { sender: 'Priya Singh', receiver: 'Neha Gupta' },
    { sender: 'Vikram Patel', receiver: 'Rohit Verma' },
    { sender: 'Anita Reddy', receiver: 'Suresh Nair' },
    { sender: 'Kiran Joshi', receiver: 'Deepak Mishra' },
    { sender: 'Meena Iyer', receiver: 'Arun Pillai' },
    { sender: 'Sanjay Rao', receiver: 'Kavita Das' },
    { sender: 'Pooja Sharma', receiver: 'Manish Tiwari' },
    { sender: 'Ramesh Agarwal', receiver: 'Sunita Chopra' },
    { sender: 'Lakshmi Menon', receiver: 'Ravi Saxena' },
    { sender: 'Gopal Krishnan', receiver: 'Usha Bhatt' },
    { sender: 'Divya Nandan', receiver: 'Prakash Hegde' },
  ]

  const destinations = [
    'Shop 12, Main Market, Khariar',
    'Plot 45, Industrial Area, Khariar',
    'Unit 8, Commercial Complex, Khariar',
    'Store 23, Mall Road, Khariar',
    'Warehouse 7, Transport Nagar, Khariar',
  ]

  for (let i = 0; i < statuses.length; i++) {
    const { status, location, truckId } = statuses[i]
    const name = names[i]
    const baseDate = new Date()
    baseDate.setDate(baseDate.getDate() - Math.floor(Math.random() * 7))

    parcels.push({
      id: `parcel-${i + 1}`,
      trackingId: `TRK-${String(i + 1).padStart(4, '0')}`,
      senderName: name.sender,
      senderPhone: `98${String(Math.floor(Math.random() * 100000000)).padStart(8, '0')}`,
      receiverName: name.receiver,
      receiverPhone: `97${String(Math.floor(Math.random() * 100000000)).padStart(8, '0')}`,
      destination: destinations[Math.floor(Math.random() * destinations.length)],
      weight: Math.round((Math.random() * 50 + 1) * 10) / 10,
      status,
      truckId,
      location,
      createdAt: baseDate.toISOString(),
      updatedAt: new Date().toISOString(),
    })
  }

  return parcels
}

const defaultParcels = generateSampleParcels()

// Update truck loads based on parcels
function syncTruckLoads(parcels: Parcel[], trucks: Truck[]): Truck[] {
  return trucks.map(truck => ({
    ...truck,
    currentLoad: parcels
      .filter(p => p.truckId === truck.id && p.location === 'TRUCK')
      .map(p => p.id),
  }))
}

const initialTrucks = syncTruckLoads(defaultParcels, defaultTrucks)

const defaultState: AppState = {
  parcels: defaultParcels,
  trucks: initialTrucks,
  users: defaultUsers,
  contacts: defaultContacts,
  currentUser: null,
}

export function loadState(): AppState {
  if (typeof window === 'undefined') {
    return defaultState
  }
  
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      return {
        ...defaultState,
        ...parsed,
        currentUser: null, // Always reset on load
      }
    }
  } catch (error) {
    console.error('Failed to load state:', error)
  }
  
  return defaultState
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return
  
  try {
    const toSave = {
      parcels: state.parcels,
      trucks: state.trucks,
      users: state.users,
      contacts: state.contacts,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
  } catch (error) {
    console.error('Failed to save state:', error)
  }
}

export function resetState(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}

// Generate next tracking ID
export function generateTrackingId(parcels: Parcel[]): string {
  const maxNum = parcels.reduce((max, p) => {
    const num = parseInt(p.trackingId.replace('TRK-', ''), 10)
    return num > max ? num : max
  }, 0)
  return `TRK-${String(maxNum + 1).padStart(4, '0')}`
}

// Generate unique ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}
