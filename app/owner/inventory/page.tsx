'use client'

import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Warehouse, Package, MapPin, User, Phone } from 'lucide-react'
import { StatusBadge } from '@/components/status-badge'

export default function OwnerInventoryPage() {
  const { parcels } = useApp()

  const city1Parcels = parcels.filter(p => p.location === 'CITY1_GARAGE')
  const city2Parcels = parcels.filter(p => p.location === 'CITY2_GARAGE')

  const renderParcelList = (parcelList: typeof parcels, emptyMessage: string) => {
    if (parcelList.length === 0) {
      return (
        <div className="text-center py-8 text-muted-foreground">
          <Package className="size-12 mx-auto mb-3 opacity-50" />
          <p>{emptyMessage}</p>
        </div>
      )
    }

    return (
      <div className="space-y-3 max-h-[500px] overflow-y-auto">
        {parcelList.map(parcel => (
          <div 
            key={parcel.id}
            className="p-4 bg-secondary/20 rounded-lg border border-border/50"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-foreground">{parcel.trackingId}</span>
                <StatusBadge status={parcel.status} />
              </div>
              <span className="text-sm text-muted-foreground">{parcel.weight} kg</span>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Sender</p>
                <div className="flex items-center gap-2 text-foreground">
                  <User className="size-3.5 text-muted-foreground" />
                  {parcel.senderName}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mt-1">
                  <Phone className="size-3.5" />
                  {parcel.senderPhone}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Receiver</p>
                <div className="flex items-center gap-2 text-foreground">
                  <User className="size-3.5 text-muted-foreground" />
                  {parcel.receiverName}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mt-1">
                  <Phone className="size-3.5" />
                  {parcel.receiverPhone}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-border/50">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="size-3.5 mt-0.5 flex-shrink-0" />
                <span className="line-clamp-1">{parcel.destination}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Garage Inventory</h1>
        <p className="text-muted-foreground">Parcels stored in your garages</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* City 1 Garage */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-lg bg-emerald-500/10">
                <Warehouse className="size-6 text-emerald-400" />
              </div>
              <div>
                <CardTitle className="text-foreground">Raipur Garage</CardTitle>
                <CardDescription>{city1Parcels.length} parcels waiting</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {renderParcelList(city1Parcels, 'No parcels in Raipur garage')}
          </CardContent>
        </Card>

        {/* City 2 Garage */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-lg bg-blue-500/10">
                <Warehouse className="size-6 text-blue-400" />
              </div>
              <div>
                <CardTitle className="text-foreground">Khariar Garage</CardTitle>
                <CardDescription>{city2Parcels.length} parcels for delivery</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {renderParcelList(city2Parcels, 'No parcels in Khariar garage')}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
