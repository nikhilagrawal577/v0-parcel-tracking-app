'use client'

import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Truck, Package, MapPin, Scale } from 'lucide-react'
import { StatusBadge } from '@/components/status-badge'
import { TRUCK_STATUS_LABELS } from '@/lib/types'

export default function OwnerTrucksPage() {
  const { trucks, parcels } = useApp()

  const getTruckParcels = (truckId: string) => {
    return parcels.filter(p => p.truckId === truckId && p.location === 'TRUCK')
  }

  const getTotalWeight = (truckId: string) => {
    return getTruckParcels(truckId).reduce((sum, p) => sum + p.weight, 0)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Truck Management</h1>
        <p className="text-muted-foreground">Monitor your fleet status and cargo</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {trucks.map(truck => {
          const truckParcels = getTruckParcels(truck.id)
          const totalWeight = getTotalWeight(truck.id)
          
          return (
            <Card key={truck.id} className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                      <Truck className="size-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-foreground">{truck.name}</CardTitle>
                      <CardDescription>{TRUCK_STATUS_LABELS[truck.status]}</CardDescription>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    truck.status === 'AT_CITY1' 
                      ? 'bg-emerald-500/20 text-emerald-400' 
                      : truck.status === 'AT_CITY2'
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {truck.status === 'AT_CITY1' ? 'Raipur' : 
                     truck.status === 'AT_CITY2' ? 'Khariar' : 'In Transit'}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Summary Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-secondary/30 rounded-lg">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <Package className="size-4" />
                      <span className="text-xs uppercase tracking-wide">Parcels</span>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{truckParcels.length}</p>
                  </div>
                  <div className="p-3 bg-secondary/30 rounded-lg">
                    <div className="flex items-center gap-2 text-muted-foreground mb-1">
                      <Scale className="size-4" />
                      <span className="text-xs uppercase tracking-wide">Weight</span>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{totalWeight.toFixed(1)} kg</p>
                  </div>
                </div>

                {/* Cargo List */}
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-3">Current Cargo</h4>
                  {truckParcels.length === 0 ? (
                    <div className="text-center py-6 text-muted-foreground bg-secondary/20 rounded-lg">
                      <Package className="size-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No cargo loaded</p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-[300px] overflow-y-auto">
                      {truckParcels.map(parcel => (
                        <div 
                          key={parcel.id}
                          className="flex items-center justify-between p-3 bg-secondary/20 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex size-8 items-center justify-center rounded bg-primary/10">
                              <Package className="size-4 text-primary" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-sm text-foreground">{parcel.trackingId}</span>
                                <StatusBadge status={parcel.status} />
                              </div>
                              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                <MapPin className="size-3" />
                                {parcel.destination.split(',')[0]}
                              </p>
                            </div>
                          </div>
                          <span className="text-sm text-muted-foreground">{parcel.weight} kg</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
