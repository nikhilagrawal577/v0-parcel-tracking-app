'use client'

import { useState } from 'react'
import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, PackageX, Truck, Check, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { StatusBadge } from '@/components/status-badge'

export default function UnloadTruckPage() {
  const { parcels, trucks, unloadParcelsFromTruck, updateTruckStatus } = useApp()
  
  const [selectedParcels, setSelectedParcels] = useState<Set<string>>(new Set())
  const [selectedTruck, setSelectedTruck] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  // Get trucks that are at City 2 (can be unloaded)
  const availableTrucks = trucks.filter(t => t.status === 'AT_CITY2')
  const selectedTruckData = trucks.find(t => t.id === selectedTruck)
  
  // Get parcels in the selected truck
  const truckParcels = selectedTruck 
    ? parcels.filter(p => p.truckId === selectedTruck && p.location === 'TRUCK')
    : []

  const handleSelectAll = () => {
    if (selectedParcels.size === truckParcels.length) {
      setSelectedParcels(new Set())
    } else {
      setSelectedParcels(new Set(truckParcels.map(p => p.id)))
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

  const handleUnload = async () => {
    if (selectedParcels.size === 0) return
    
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 300))
    
    unloadParcelsFromTruck(Array.from(selectedParcels))
    setSuccess(`${selectedParcels.size} parcels unloaded to City 2 garage`)
    setSelectedParcels(new Set())
    setIsLoading(false)
  }

  const handleReturnTrip = async (truckId: string) => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 300))
    updateTruckStatus(truckId, 'IN_TRANSIT_TO_CITY1')
    setIsLoading(false)
  }

  const handleArriveTruck = async (truckId: string, destination: 'AT_CITY1' | 'AT_CITY2') => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 300))
    updateTruckStatus(truckId, destination)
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

      <div>
        <h1 className="text-2xl font-bold text-foreground">Unload Truck</h1>
        <p className="text-muted-foreground">Unload parcels from trucks at City 2</p>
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
                    <PackageX className="size-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base text-foreground">Select Truck to Unload</CardTitle>
                    <CardDescription>Choose a truck at City 2</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select 
                value={selectedTruck} 
                onValueChange={(value) => {
                  setSelectedTruck(value)
                  setSelectedParcels(new Set())
                }}
              >
                <SelectTrigger className="bg-input border-border text-foreground">
                  <SelectValue placeholder="Select truck at City 2" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border">
                  {availableTrucks.length === 0 ? (
                    <div className="p-2 text-sm text-muted-foreground text-center">
                      No trucks at City 2
                    </div>
                  ) : (
                    availableTrucks.map(truck => (
                      <SelectItem key={truck.id} value={truck.id}>
                        {truck.name} ({truck.currentLoad.length} parcels)
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>

              {selectedTruck && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {truckParcels.length} parcels in {selectedTruckData?.name}
                    </span>
                    {truckParcels.length > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleSelectAll}
                        className="border-border"
                      >
                        {selectedParcels.size === truckParcels.length ? 'Deselect All' : 'Select All'}
                      </Button>
                    )}
                  </div>

                  {truckParcels.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <PackageX className="size-12 mx-auto mb-3 opacity-50" />
                      <p>No parcels in this truck</p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[400px] overflow-y-auto">
                      {truckParcels.map(parcel => (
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
                              {parcel.receiverName} - {parcel.destination}
                            </p>
                          </div>
                          <span className="text-sm text-muted-foreground">{parcel.weight} kg</span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Unload Parcels</CardTitle>
              <CardDescription>Move parcels to City 2 garage</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedParcels.size > 0 && (
                <div className="p-3 bg-secondary/50 rounded-lg">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{selectedParcels.size}</span> parcels selected
                  </p>
                </div>
              )}

              <Button
                onClick={handleUnload}
                disabled={selectedParcels.size === 0 || isLoading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isLoading ? 'Unloading...' : `Unload ${selectedParcels.size} Parcels`}
              </Button>
            </CardContent>
          </Card>

          {/* Truck Status */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Truck Management</CardTitle>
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
                  
                  {/* Return trip button */}
                  {truck.status === 'AT_CITY2' && truck.currentLoad.length === 0 && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleReturnTrip(truck.id)}
                      disabled={isLoading}
                      className="w-full border-border text-foreground"
                    >
                      Return to City 1
                    </Button>
                  )}
                  
                  {/* Arrive buttons for in-transit trucks */}
                  {truck.status === 'IN_TRANSIT_TO_CITY2' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleArriveTruck(truck.id, 'AT_CITY2')}
                      disabled={isLoading}
                      className="w-full border-border text-foreground"
                    >
                      Arrive at City 2
                    </Button>
                  )}
                  {truck.status === 'IN_TRANSIT_TO_CITY1' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleArriveTruck(truck.id, 'AT_CITY1')}
                      disabled={isLoading}
                      className="w-full border-border text-foreground"
                    >
                      Arrive at City 1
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
                <p className="font-medium text-amber-400">No trucks at City 2</p>
                <p className="text-sm text-muted-foreground">Wait for trucks to arrive</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
