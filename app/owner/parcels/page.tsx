'use client'

import { useState } from 'react'
import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Package, Search } from 'lucide-react'
import { StatusBadge } from '@/components/status-badge'
import { STATUS_LABELS } from '@/lib/types'
import type { ParcelStatus } from '@/lib/types'

export default function OwnerParcelsPage() {
  const { parcels } = useApp()
  
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ParcelStatus | 'ALL'>('ALL')

  const filteredParcels = parcels.filter(parcel => {
    // Search filter
    const searchLower = search.toLowerCase()
    const matchesSearch = search === '' || 
      parcel.trackingId.toLowerCase().includes(searchLower) ||
      parcel.senderName.toLowerCase().includes(searchLower) ||
      parcel.receiverName.toLowerCase().includes(searchLower) ||
      parcel.senderPhone.includes(search) ||
      parcel.receiverPhone.includes(search)
    
    // Status filter
    const matchesStatus = statusFilter === 'ALL' || parcel.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  // Sort by updated date (newest first)
  const sortedParcels = [...filteredParcels].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">All Parcels</h1>
        <p className="text-muted-foreground">View and search all parcels in the system</p>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search by tracking ID, name, or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-input border-border text-foreground"
              />
            </div>
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as ParcelStatus | 'ALL')}>
              <SelectTrigger className="w-full sm:w-48 bg-input border-border text-foreground">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="ALL">All Statuses</SelectItem>
                {(Object.keys(STATUS_LABELS) as ParcelStatus[]).map(status => (
                  <SelectItem key={status} value={status}>
                    {STATUS_LABELS[status]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <Package className="size-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-base text-foreground">Parcels</CardTitle>
                <CardDescription>
                  Showing {sortedParcels.length} of {parcels.length} parcels
                </CardDescription>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {sortedParcels.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Package className="size-12 mx-auto mb-3 opacity-50" />
              <p>No parcels found</p>
              <p className="text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Tracking ID</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Sender</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Receiver</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Location</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Weight</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wide">Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedParcels.map(parcel => (
                    <tr key={parcel.id} className="border-b border-border/50 hover:bg-secondary/30">
                      <td className="py-3 px-4">
                        <span className="font-mono text-sm text-foreground">{parcel.trackingId}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm text-foreground">{parcel.senderName}</p>
                          <p className="text-xs text-muted-foreground">{parcel.senderPhone}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm text-foreground">{parcel.receiverName}</p>
                          <p className="text-xs text-muted-foreground">{parcel.receiverPhone}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={parcel.status} />
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-muted-foreground">
                          {parcel.location === 'CITY1_GARAGE' ? 'Raipur Garage' :
                           parcel.location === 'CITY2_GARAGE' ? 'Khariar Garage' :
                           parcel.location === 'TRUCK' ? (parcel.truckId === 'truck-1' ? 'Truck 1' : 'Truck 2') :
                           'Delivered'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-muted-foreground">{parcel.weight} kg</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-muted-foreground">
                          {new Date(parcel.updatedAt).toLocaleDateString()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
