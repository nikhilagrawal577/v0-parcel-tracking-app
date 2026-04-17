'use client'

import { useState } from 'react'
import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, PackageCheck, Check, MapPin } from 'lucide-react'
import Link from 'next/link'
import { StatusBadge } from '@/components/status-badge'

export default function DeliverPage() {
  const { parcels, deliverParcels } = useApp()
  
  const [selectedParcels, setSelectedParcels] = useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  // Get parcels that are UNLOADED (ready to deliver)
  const unloadedParcels = parcels.filter(p => p.status === 'UNLOADED')

  const handleSelectAll = () => {
    if (selectedParcels.size === unloadedParcels.length) {
      setSelectedParcels(new Set())
    } else {
      setSelectedParcels(new Set(unloadedParcels.map(p => p.id)))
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

  const handleDeliver = async () => {
    if (selectedParcels.size === 0) return
    
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 300))
    
    deliverParcels(Array.from(selectedParcels))
    setSuccess(`${selectedParcels.size} parcels delivered successfully!`)
    setSelectedParcels(new Set())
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
          <h1 className="text-2xl font-bold text-foreground">Deliver Parcels</h1>
          <p className="text-muted-foreground">Mark parcels as delivered to customer shops</p>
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
                    <PackageCheck className="size-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base text-foreground">Ready for Delivery</CardTitle>
                    <CardDescription>{unloadedParcels.length} parcels in Khariar garage</CardDescription>
                  </div>
                </div>
                {unloadedParcels.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSelectAll}
                    className="border-border"
                  >
                    {selectedParcels.size === unloadedParcels.length ? 'Deselect All' : 'Select All'}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {unloadedParcels.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <PackageCheck className="size-12 mx-auto mb-3 opacity-50" />
                  <p>No parcels ready for delivery</p>
                  <p className="text-sm mt-1">Unload parcels from trucks first</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[500px] overflow-y-auto">
                  {unloadedParcels.map(parcel => (
                    <div
                      key={parcel.id}
                      className={`flex items-start gap-4 p-4 rounded-lg border transition-colors cursor-pointer ${
                        selectedParcels.has(parcel.id)
                          ? 'bg-primary/5 border-primary/30'
                          : 'bg-secondary/30 border-border hover:border-border/80'
                      }`}
                      onClick={() => handleToggleParcel(parcel.id)}
                    >
                      <Checkbox
                        checked={selectedParcels.has(parcel.id)}
                        onCheckedChange={() => handleToggleParcel(parcel.id)}
                        className="border-border mt-1"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-sm text-foreground">{parcel.trackingId}</span>
                          <StatusBadge status={parcel.status} />
                        </div>
                        <p className="text-sm text-foreground font-medium">
                          {parcel.receiverName}
                        </p>
                        <p className="text-sm text-muted-foreground mb-2">
                          Phone: {parcel.receiverPhone}
                        </p>
                        <div className="flex items-start gap-2 text-sm text-muted-foreground">
                          <MapPin className="size-3.5 mt-0.5 flex-shrink-0" />
                          <span className="line-clamp-2">{parcel.destination}</span>
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">{parcel.weight} kg</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Action Panel */}
        <div className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Mark as Delivered</CardTitle>
              <CardDescription>Confirm delivery to customer</CardDescription>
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
                onClick={handleDeliver}
                disabled={selectedParcels.size === 0 || isLoading}
                className="w-full bg-emerald-600 text-white hover:bg-emerald-600/90"
              >
                {isLoading ? 'Processing...' : `Deliver ${selectedParcels.size} Parcels`}
              </Button>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-foreground">Delivery Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                <span className="text-sm text-muted-foreground">Ready to deliver</span>
                <span className="font-medium text-foreground">{unloadedParcels.length}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                <span className="text-sm text-muted-foreground">Delivered today</span>
                <span className="font-medium text-emerald-400">
                  {parcels.filter(p => {
                    if (p.status !== 'DELIVERED') return false
                    const today = new Date().toDateString()
                    const updated = new Date(p.updatedAt).toDateString()
                    return today === updated
                  }).length}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                <span className="text-sm text-muted-foreground">Total delivered</span>
                <span className="font-medium text-foreground">
                  {parcels.filter(p => p.status === 'DELIVERED').length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
