'use client'

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import type { AppState, Parcel, ParcelStatus, Truck, TruckStatus, User, UserRole, Contact } from '@/lib/types'
import { loadState, saveState, generateTrackingId, generateId } from '@/lib/store'

interface AppContextType extends AppState {
  // Auth
  login: (role: UserRole, credential: string) => boolean
  logout: () => void
  
  // Contacts
  addContact: (contact: Omit<Contact, 'id'>) => Contact
  
  // Parcels
  addParcel: (parcel: Omit<Parcel, 'id' | 'trackingId' | 'status' | 'truckId' | 'location' | 'createdAt' | 'updatedAt'>) => Parcel
  addMultipleParcels: (parcelData: Omit<Parcel, 'id' | 'trackingId' | 'status' | 'truckId' | 'location' | 'createdAt' | 'updatedAt'>, count: number) => Parcel[]
  updateParcelStatus: (parcelId: string, status: ParcelStatus, truckId?: string | null) => void
  loadParcelsToTruck: (parcelIds: string[], truckId: string) => void
  unloadParcelsFromTruck: (parcelIds: string[]) => void
  deliverParcels: (parcelIds: string[]) => void
  
  // Trucks
  updateTruckStatus: (truckId: string, status: TruckStatus) => void
  startTruckTrip: (truckId: string) => void
  
  // Queries
  getParcelsByPhone: (phone: string) => Parcel[]
  getParcelsByStatus: (status: ParcelStatus) => Parcel[]
  getParcelsInGarage: (city: 'CITY1' | 'CITY2') => Parcel[]
  getParcelsInTruck: (truckId: string) => Parcel[]
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => ({
    parcels: [],
    trucks: [],
    users: [],
    contacts: [],
    currentUser: null,
  }))
  const [isHydrated, setIsHydrated] = useState(false)

  // Load state on mount
  useEffect(() => {
    const loaded = loadState()
    setState(loaded)
    setIsHydrated(true)
  }, [])

  // Save state on changes (after hydration)
  useEffect(() => {
    if (isHydrated) {
      saveState(state)
    }
  }, [state, isHydrated])

  // Auth
  const login = useCallback((role: UserRole, credential: string): boolean => {
    if (role === 'CUSTOMER') {
      // For customers, credential is phone number
      const customerParcels = state.parcels.filter(
        p => p.senderPhone === credential || p.receiverPhone === credential
      )
      if (customerParcels.length > 0) {
        setState(prev => ({
          ...prev,
          currentUser: { id: credential, name: 'Customer', role: 'CUSTOMER' },
        }))
        return true
      }
      return false
    }

    // For owner/staff, credential is PIN
    const user = state.users.find(u => u.role === role && u.pin === credential)
    if (user) {
      setState(prev => ({ ...prev, currentUser: user }))
      return true
    }
    return false
  }, [state.parcels, state.users])

  const logout = useCallback(() => {
    setState(prev => ({ ...prev, currentUser: null }))
  }, [])

  // Contacts
  const addContact = useCallback((contactData: Omit<Contact, 'id'>): Contact => {
    const newContact: Contact = {
      ...contactData,
      id: generateId(),
    }
    
    setState(prev => ({
      ...prev,
      contacts: [...prev.contacts, newContact],
    }))
    
    return newContact
  }, [])

  // Parcels
  const addParcel = useCallback((parcelData: Omit<Parcel, 'id' | 'trackingId' | 'status' | 'truckId' | 'location' | 'createdAt' | 'updatedAt'>): Parcel => {
    const now = new Date().toISOString()
    const newParcel: Parcel = {
      ...parcelData,
      id: generateId(),
      trackingId: generateTrackingId(state.parcels),
      status: 'RECEIVED',
      truckId: null,
      location: 'CITY1_GARAGE',
      createdAt: now,
      updatedAt: now,
    }
    
    setState(prev => ({
      ...prev,
      parcels: [...prev.parcels, newParcel],
    }))
    
    return newParcel
  }, [state.parcels])

  const addMultipleParcels = useCallback((parcelData: Omit<Parcel, 'id' | 'trackingId' | 'status' | 'truckId' | 'location' | 'createdAt' | 'updatedAt'>, count: number): Parcel[] => {
    const now = new Date().toISOString()
    const newParcels: Parcel[] = []
    
    setState(prev => {
      let currentParcels = prev.parcels
      
      for (let i = 0; i < count; i++) {
        const newParcel: Parcel = {
          ...parcelData,
          id: generateId(),
          trackingId: generateTrackingId(currentParcels),
          status: 'RECEIVED',
          truckId: null,
          location: 'CITY1_GARAGE',
          createdAt: now,
          updatedAt: now,
        }
        newParcels.push(newParcel)
        currentParcels = [...currentParcels, newParcel]
      }
      
      return {
        ...prev,
        parcels: currentParcels,
      }
    })
    
    return newParcels
  }, [])

  const updateParcelStatus = useCallback((parcelId: string, status: ParcelStatus, truckId?: string | null) => {
    setState(prev => ({
      ...prev,
      parcels: prev.parcels.map(p => {
        if (p.id !== parcelId) return p
        
        let location = p.location
        if (status === 'RECEIVED') location = 'CITY1_GARAGE'
        else if (status === 'LOADED' || status === 'IN_TRANSIT') location = 'TRUCK'
        else if (status === 'UNLOADED') location = 'CITY2_GARAGE'
        else if (status === 'DELIVERED') location = 'DELIVERED'
        
        return {
          ...p,
          status,
          location,
          truckId: truckId !== undefined ? truckId : p.truckId,
          updatedAt: new Date().toISOString(),
        }
      }),
    }))
  }, [])

  const loadParcelsToTruck = useCallback((parcelIds: string[], truckId: string) => {
    setState(prev => {
      const updatedParcels = prev.parcels.map(p => {
        if (!parcelIds.includes(p.id)) return p
        return {
          ...p,
          status: 'LOADED' as ParcelStatus,
          truckId,
          location: 'TRUCK' as const,
          updatedAt: new Date().toISOString(),
        }
      })
      
      const updatedTrucks = prev.trucks.map(t => {
        if (t.id !== truckId) return t
        return {
          ...t,
          currentLoad: [...new Set([...t.currentLoad, ...parcelIds])],
        }
      })
      
      return { ...prev, parcels: updatedParcels, trucks: updatedTrucks }
    })
  }, [])

  const unloadParcelsFromTruck = useCallback((parcelIds: string[]) => {
    setState(prev => {
      const updatedParcels = prev.parcels.map(p => {
        if (!parcelIds.includes(p.id)) return p
        return {
          ...p,
          status: 'UNLOADED' as ParcelStatus,
          truckId: null,
          location: 'CITY2_GARAGE' as const,
          updatedAt: new Date().toISOString(),
        }
      })
      
      const updatedTrucks = prev.trucks.map(t => ({
        ...t,
        currentLoad: t.currentLoad.filter(id => !parcelIds.includes(id)),
      }))
      
      return { ...prev, parcels: updatedParcels, trucks: updatedTrucks }
    })
  }, [])

  const deliverParcels = useCallback((parcelIds: string[]) => {
    setState(prev => ({
      ...prev,
      parcels: prev.parcels.map(p => {
        if (!parcelIds.includes(p.id)) return p
        return {
          ...p,
          status: 'DELIVERED' as ParcelStatus,
          location: 'DELIVERED' as const,
          updatedAt: new Date().toISOString(),
        }
      }),
    }))
  }, [])

  // Trucks
  const updateTruckStatus = useCallback((truckId: string, status: TruckStatus) => {
    setState(prev => ({
      ...prev,
      trucks: prev.trucks.map(t => 
        t.id === truckId ? { ...t, status } : t
      ),
    }))
  }, [])

  const startTruckTrip = useCallback((truckId: string) => {
    setState(prev => {
      const truck = prev.trucks.find(t => t.id === truckId)
      if (!truck) return prev

      // Determine new status based on current status
      let newTruckStatus: TruckStatus
      if (truck.status === 'AT_CITY1') {
        newTruckStatus = 'IN_TRANSIT_TO_CITY2'
      } else if (truck.status === 'AT_CITY2') {
        newTruckStatus = 'IN_TRANSIT_TO_CITY1'
      } else {
        return prev // Already in transit
      }

      // Update truck status
      const updatedTrucks = prev.trucks.map(t => 
        t.id === truckId ? { ...t, status: newTruckStatus } : t
      )

      // Update parcels in this truck to IN_TRANSIT
      const updatedParcels = prev.parcels.map(p => {
        if (p.truckId !== truckId || p.location !== 'TRUCK') return p
        return {
          ...p,
          status: 'IN_TRANSIT' as ParcelStatus,
          updatedAt: new Date().toISOString(),
        }
      })

      return { ...prev, trucks: updatedTrucks, parcels: updatedParcels }
    })
  }, [])

  // Queries
  const getParcelsByPhone = useCallback((phone: string): Parcel[] => {
    return state.parcels.filter(
      p => p.senderPhone === phone || p.receiverPhone === phone
    )
  }, [state.parcels])

  const getParcelsByStatus = useCallback((status: ParcelStatus): Parcel[] => {
    return state.parcels.filter(p => p.status === status)
  }, [state.parcels])

  const getParcelsInGarage = useCallback((city: 'CITY1' | 'CITY2'): Parcel[] => {
    const location = city === 'CITY1' ? 'CITY1_GARAGE' : 'CITY2_GARAGE'
    return state.parcels.filter(p => p.location === location)
  }, [state.parcels])

  const getParcelsInTruck = useCallback((truckId: string): Parcel[] => {
    return state.parcels.filter(p => p.truckId === truckId && p.location === 'TRUCK')
  }, [state.parcels])

  const value: AppContextType = {
    ...state,
    login,
    logout,
    addContact,
    addParcel,
    addMultipleParcels,
    updateParcelStatus,
    loadParcelsToTruck,
    unloadParcelsFromTruck,
    deliverParcels,
    updateTruckStatus,
    startTruckTrip,
    getParcelsByPhone,
    getParcelsByStatus,
    getParcelsInGarage,
    getParcelsInTruck,
  }

  // Show loading state until hydrated
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
