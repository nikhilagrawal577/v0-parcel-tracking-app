'use client'

import { useState } from 'react'
import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Package, Truck, Check, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { StatusBadge } from '@/components/status-badge'

export default function LoadTruckPage() {
  const { parcels, trucks, loadParcelsToTruck, startTruckTrip } = useApp()
  
  const [selectedParcels, setSelectedParcels] = useState<Set<string>>(new Set())
  const [selectedTruck, setSelectedTruck] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  // Get parcels that are RECEIVED (ready to load)
  const receivedParcels = parcels.filter(p => p.status === 'RECEIVED')
  
  // Get trucks that are at City 1 (can be loaded)
  const availableTrucks = trucks.filter(t => t.status === 'AT_CITY1')
  const selectedTruckData = trucks.find(t => t.id === selectedTruck)

  const handleSelectAll = () => {
    if (selectedParcels.size === receivedParcels.length) {
      setSelectedParcels(new Set())
    } else {
      setSelectedParcels(new Set(receivedParcels.map(p => p.id)))
    }
  }

  const handleToggleParcel = (parcelId: string) => {
    setSelectedParcels(prev => {
      const newSet = new Set(prev)
      if (newSet.has(parcelId)) {
        newSet.delete(parcelId)
      } else {
        newSet.add(parcelId)
      }
      return newSet
    })
    setSuccess(null)
  }

  const handleLoad = async () => {
    if (!selectedTruck || selectedParcels.size === 0) return
    
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 300))
    
    loadParcelsToTruck(Array.from(selectedParcels), selectedTruck)
    setSuccess(`${selectedParcels.size} parcels loaded to ${selectedTruckData?.name}`)
    setSelectedParcels(new Set())
    setIsLoading(false)
  }

  const handleStartTrip = async (truckId: string) => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 300))
    startTruckTrip(truckId)
    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/staff"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Load Truck</h1>
          <p className="text-muted-foreground">Select parcels from Raipur garage to load into truck</p>
        </div>
      </div>

      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-3">
          <Check className="size-5 text-emerald-500" />
          <p className="font-medium text-emerald-400">{success}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Parcel Selection */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                    <Package className="size-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base text-foreground">Parcels Ready to Load</CardTitle>
                    <CardDescription>{receivedParcels.length} parcels in Raipur garage</CardDescription>
                  </div>
                </div>
                {receivedParcels.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSelectAll}
                    className="border-border"
                  >
                    {selectedParcels.size === receivedParcels.length ? 'Deselect All' : 'Select All'}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {receivedParcels.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Package className="size-12 mx-auto mb-3 opacity-50" />
                  <p>No parcels waiting to be loaded</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {receivedParcels.map(parcel => (
                    <div
                      key={parcel.id}
                      className={`flex items-center gap-4 p-3 rounded-lg border transition-colors cursor-pointer ${
                        selectedParcels.has(parcel.id)
                          ? 'bg-primary/5 border-primary/30'
                          : 'bg-secondary/30 border-border hover:border-border/80'
                      }`}
                      onClick={() => handleToggleParcel(parcel.id)}
                    >
                      <Checkbox
                        checked={selectedParcels.has(parcel.id)}
                        onCheckedChange={() => handleToggleParcel(parcel.id)}
                        className="border-border"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-foreground">{parcel.trackingId}</span>
                          <StatusBadge status={parcel.status} />
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {parcel.senderName} → {parcel.receiverName}
                        </p>
                      </div>
                      <span className="text-sm text-muted-foreground">{parcel.weight} kg</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Truck Selection & Action */}
        <div className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Load to Truck</CardTitle>
              <CardDescription>Select a truck at Raipur</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={selectedTruck} onValueChange={setSelectedTruck}>
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue placeholder="Select truck" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {availableTrucks.length === 0 ? (
                    <div className="p-2 text-sm text-muted-foreground text-center">
                      No trucks at Raipur
                    </div>
                  ) : (
                    availableTrucks.map(truck => (
                      <SelectItem key={truck.id} value={truck.id}>
                        {truck.name} ({truck.currentLoad.length} loaded)
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>

              {selectedParcels.size > 0 && (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{selectedParcels.size}</span> parcels selected
                  </p>
                </div>
              )}

              <Button
                onClick={handleLoad}
                disabled={!selectedTruck || selectedParcels.size === 0 || isLoading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isLoading ? 'Loading...' : `Load ${selectedParcels.size} Parcels`}
              </Button>
            </CardContent>
          </Card>

          {/* Truck Status & Start Trip */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Truck Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {trucks.map(truck => (
                <div key={truck.id} className="p-3 bg-secondary/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Truck className="size-4 text-primary" />
                      <span className="font-medium text-foreground">{truck.name}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      truck.status === 'AT_CITY1' 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : truck.status === 'AT_CITY2'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {truck.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {truck.currentLoad.length} parcels loaded
                  </p>
                  {truck.status === 'AT_CITY1' && truck.currentLoad.length > 0 && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleStartTrip(truck.id)}
                      disabled={isLoading}
                      className="w-full border-border text-foreground"
                    >
                      Start Trip to Khariar
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {availableTrucks.length === 0 && (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-start gap-3">
              <AlertCircle className="size-5 text-amber-500 mt-0.5" />
              <div>
                <p className="font-medium text-amber-400">No trucks available</p>
                <p className="text-sm text-muted-foreground">All trucks are in transit or at Khariar</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
