// Parcel status flow: RECEIVED → LOADED → IN_TRANSIT → UNLOADED → DELIVERED
export type ParcelStatus = 'RECEIVED' | 'LOADED' | 'IN_TRANSIT' | 'UNLOADED' | 'DELIVERED'

export type TruckStatus = 'AT_CITY1' | 'IN_TRANSIT_TO_CITY2' | 'AT_CITY2' | 'IN_TRANSIT_TO_CITY1'

export type UserRole = 'OWNER' | 'STAFF' | 'CUSTOMER'

export interface Contact {
  id: string
  name: string
  phone: string
  address: string
  city: 'RAIPUR' | 'KHARIAR'
}

export interface Parcel {
  id: string
  trackingId: string
  senderName: string
  senderPhone: string
  receiverName: string
  receiverPhone: string
  destination: string
  weight: number // in kg
  status: ParcelStatus
  truckId: string | null
  location: 'CITY1_GARAGE' | 'TRUCK' | 'CITY2_GARAGE' | 'DELIVERED'
  createdAt: string
  updatedAt: string
}

export interface Truck {
  id: string
  name: string
  status: TruckStatus
  currentLoad: string[] // parcel IDs
}

export interface User {
  id: string
  name: string
  role: UserRole
  pin?: string // for OWNER and STAFF
}

export interface AppState {
  parcels: Parcel[]
  trucks: Truck[]
  users: User[]
  contacts: Contact[]
  currentUser: User | null
}

// Status display helpers
export const STATUS_LABELS: Record<ParcelStatus, string> = {
  RECEIVED: 'Received',
  LOADED: 'Loaded',
  IN_TRANSIT: 'In Transit',
  UNLOADED: 'Unloaded',
  DELIVERED: 'Delivered',
}

export const STATUS_COLORS: Record<ParcelStatus, string> = {
  RECEIVED: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  LOADED: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  IN_TRANSIT: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  UNLOADED: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  DELIVERED: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
}

export const TRUCK_STATUS_LABELS: Record<TruckStatus, string> = {
  AT_CITY1: 'At Raipur',
  IN_TRANSIT_TO_CITY2: 'En Route to Khariar',
  AT_CITY2: 'At Khariar',
  IN_TRANSIT_TO_CITY1: 'En Route to Raipur',
}

// City names
export const CITY_NAMES = {
  CITY1: 'Raipur',
  CITY2: 'Khariar',
} as const
