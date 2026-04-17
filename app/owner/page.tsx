'use client'

import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Package, Truck, Warehouse, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import { STATUS_LABELS } from '@/lib/types'
import type { ParcelStatus } from '@/lib/types'

export default function OwnerDashboard() {
  const { parcels, trucks } = useApp()

  // Stats
  const totalParcels = parcels.length
  const receivedCount = parcels.filter(p => p.status === 'RECEIVED').length
  const loadedCount = parcels.filter(p => p.status === 'LOADED').length
  const inTransitCount = parcels.filter(p => p.status === 'IN_TRANSIT').length
  const unloadedCount = parcels.filter(p => p.status === 'UNLOADED').length
  const deliveredCount = parcels.filter(p => p.status === 'DELIVERED').length
  
  const city1Inventory = parcels.filter(p => p.location === 'CITY1_GARAGE').length
  const city2Inventory = parcels.filter(p => p.location === 'CITY2_GARAGE').length
  const inTrucks = parcels.filter(p => p.location === 'TRUCK').length

  // Recent activity
  const recentParcels = [...parcels]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5)

  const statusColors: Record<ParcelStatus, string> = {
    RECEIVED: 'text-amber-400',
    LOADED: 'text-blue-400',
    IN_TRANSIT: 'text-cyan-400',
    UNLOADED: 'text-orange-400',
    DELIVERED: 'text-emerald-400',
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Owner Dashboard</h1>
        <p className="text-muted-foreground">Overview of your transport operations</p>
      </div>

      {/* Key Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Parcels</p>
                <p className="text-3xl font-bold text-foreground">{totalParcels}</p>
              </div>
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                <Package className="size-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Transit</p>
                <p className="text-3xl font-bold text-cyan-400">{inTransitCount + loadedCount}</p>
              </div>
              <div className="flex size-12 items-center justify-center rounded-full bg-cyan-500/10">
                <Truck className="size-6 text-cyan-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Warehouses</p>
                <p className="text-3xl font-bold text-amber-400">{city1Inventory + city2Inventory}</p>
              </div>
              <div className="flex size-12 items-center justify-center rounded-full bg-amber-500/10">
                <Warehouse className="size-6 text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Delivered</p>
                <p className="text-3xl font-bold text-emerald-400">{deliveredCount}</p>
              </div>
              <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500/10">
                <CheckCircle className="size-6 text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Status Breakdown */}
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-foreground">Parcel Status Breakdown</CardTitle>
            <CardDescription>Distribution across all statuses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { status: 'RECEIVED' as ParcelStatus, count: receivedCount, color: 'bg-amber-500' },
                { status: 'LOADED' as ParcelStatus, count: loadedCount, color: 'bg-blue-500' },
                { status: 'IN_TRANSIT' as ParcelStatus, count: inTransitCount, color: 'bg-cyan-500' },
                { status: 'UNLOADED' as ParcelStatus, count: unloadedCount, color: 'bg-orange-500' },
                { status: 'DELIVERED' as ParcelStatus, count: deliveredCount, color: 'bg-emerald-500' },
              ].map(item => (
                <div key={item.status} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{STATUS_LABELS[item.status]}</span>
                    <span className="font-medium text-foreground">{item.count}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${item.color} transition-all`}
                      style={{ width: `${totalParcels > 0 ? (item.count / totalParcels) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Truck Status */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Truck Status</CardTitle>
            <CardDescription>Current location of your fleet</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {trucks.map(truck => (
              <div key={truck.id} className="p-4 bg-secondary/30 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Truck className="size-4 text-primary" />
                    <span className="font-medium text-foreground">{truck.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    truck.status === 'AT_CITY1' 
                      ? 'bg-emerald-500/20 text-emerald-400' 
                      : truck.status === 'AT_CITY2'
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {truck.status === 'AT_CITY1' ? 'At Raipur' : 
                     truck.status === 'AT_CITY2' ? 'At Khariar' : 
                     truck.status === 'IN_TRANSIT_TO_CITY2' ? 'To Khariar' : 'To Raipur'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {truck.currentLoad.length} parcels loaded
                </p>
              </div>
            ))}
            
            <Link 
              href="/owner/trucks"
              className="flex items-center justify-center gap-2 p-3 text-sm text-primary hover:bg-primary/5 rounded-lg transition-colors"
            >
              View Details
              <ArrowRight className="size-4" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-foreground">Recent Activity</CardTitle>
              <CardDescription>Latest parcel updates</CardDescription>
            </div>
            <Link 
              href="/owner/parcels"
              className="text-sm text-primary hover:underline"
            >
              View All
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentParcels.map(parcel => (
              <div 
                key={parcel.id} 
                className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-8 items-center justify-center rounded-full bg-primary/10">
                    <Package className="size-4 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-foreground">{parcel.trackingId}</span>
                      <span className={`text-xs ${statusColors[parcel.status]}`}>
                        {STATUS_LABELS[parcel.status]}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {parcel.senderName} → {parcel.receiverName}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="size-3.5" />
                  {new Date(parcel.updatedAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
