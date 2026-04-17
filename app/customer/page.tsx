'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Truck, Package, LogOut, MapPin, CheckCircle, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { StatusBadge } from '@/components/status-badge'
import { STATUS_LABELS } from '@/lib/types'
import type { ParcelStatus } from '@/lib/types'

const statusOrder: ParcelStatus[] = ['RECEIVED', 'LOADED', 'IN_TRANSIT', 'UNLOADED', 'DELIVERED']

function getStatusStep(status: ParcelStatus): number {
  return statusOrder.indexOf(status)
}

export default function CustomerPage() {
  const router = useRouter()
  const { currentUser, parcels, logout } = useApp()

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'CUSTOMER') {
      router.push('/login?role=customer')
    }
  }, [currentUser, router])

  if (!currentUser || currentUser.role !== 'CUSTOMER') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  // Get parcels for this customer (by phone number)
  const customerParcels = parcels.filter(
    p => p.senderPhone === currentUser.id || p.receiverPhone === currentUser.id
  )

  const sentParcels = customerParcels.filter(p => p.senderPhone === currentUser.id)
  const receivingParcels = customerParcels.filter(p => p.receiverPhone === currentUser.id)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary">
              <Truck className="size-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-semibold text-lg text-foreground">ParcelTrack</h1>
              <p className="text-xs text-muted-foreground">Customer Portal</p>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              Phone: {currentUser.id}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="size-4" />
              <span className="hidden sm:inline ml-2">Exit</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Summary */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Your Parcels</h2>
            <p className="text-muted-foreground">
              Tracking {customerParcels.length} parcel{customerParcels.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Stats */}
          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="bg-card border-border">
              <CardContent className="pt-6 text-center">
                <p className="text-3xl font-bold text-foreground">{customerParcels.length}</p>
                <p className="text-sm text-muted-foreground">Total Parcels</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="pt-6 text-center">
                <p className="text-3xl font-bold text-amber-400">{sentParcels.length}</p>
                <p className="text-sm text-muted-foreground">Sent by You</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="pt-6 text-center">
                <p className="text-3xl font-bold text-emerald-400">{receivingParcels.length}</p>
                <p className="text-sm text-muted-foreground">Receiving</p>
              </CardContent>
            </Card>
          </div>

          {/* Parcels List */}
          {customerParcels.length === 0 ? (
            <Card className="bg-card border-border">
              <CardContent className="py-12 text-center">
                <Package className="size-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-medium text-foreground mb-2">No Parcels Found</h3>
                <p className="text-muted-foreground">
                  No parcels are associated with this phone number yet.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {customerParcels.map(parcel => {
                const isSender = parcel.senderPhone === currentUser.id
                const currentStep = getStatusStep(parcel.status)
                
                return (
                  <Card key={parcel.id} className="bg-card border-border overflow-hidden">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <CardTitle className="font-mono text-foreground">{parcel.trackingId}</CardTitle>
                            <StatusBadge status={parcel.status} />
                          </div>
                          <CardDescription>
                            {isSender ? 'Sent by you' : 'Receiving'}
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">{parcel.weight} kg</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Status Timeline */}
                      <div className="relative">
                        <div className="flex items-center justify-between">
                          {statusOrder.map((status, index) => {
                            const isCompleted = index <= currentStep
                            const isCurrent = index === currentStep
                            
                            return (
                              <div key={status} className="flex flex-col items-center flex-1">
                                <div className={`flex size-8 items-center justify-center rounded-full border-2 transition-colors ${
                                  isCompleted 
                                    ? 'bg-primary border-primary' 
                                    : 'bg-secondary border-border'
                                }`}>
                                  {isCompleted ? (
                                    <CheckCircle className="size-4 text-primary-foreground" />
                                  ) : (
                                    <Clock className="size-4 text-muted-foreground" />
                                  )}
                                </div>
                                <span className={`mt-2 text-xs text-center ${
                                  isCurrent ? 'text-primary font-medium' : 'text-muted-foreground'
                                }`}>
                                  {STATUS_LABELS[status]}
                                </span>
                                {index < statusOrder.length - 1 && (
                                  <div className="absolute top-4 left-0 right-0 h-0.5 -z-10">
                                    <div 
                                      className="h-full bg-border"
                                      style={{
                                        marginLeft: `${(index + 0.5) * 20}%`,
                                        width: '20%',
                                      }}
                                    />
                                    {index < currentStep && (
                                      <div 
                                        className="h-full bg-primary absolute top-0"
                                        style={{
                                          marginLeft: `${(index + 0.5) * 20}%`,
                                          width: '20%',
                                        }}
                                      />
                                    )}
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* Details */}
                      <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">From</p>
                          <p className="text-sm text-foreground">{parcel.senderName}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">To</p>
                          <p className="text-sm text-foreground">{parcel.receiverName}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 text-sm">
                        <MapPin className="size-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{parcel.destination}</span>
                      </div>

                      {parcel.truckId && parcel.location === 'TRUCK' && (
                        <div className="flex items-center gap-2 p-3 bg-cyan-500/10 rounded-lg">
                          <Truck className="size-4 text-cyan-400" />
                          <span className="text-sm text-cyan-400">
                            Currently in {parcel.truckId === 'truck-1' ? 'Truck 1' : 'Truck 2'}
                          </span>
                        </div>
                      )}

                      {parcel.status === 'DELIVERED' && (
                        <div className="flex items-center gap-2 p-3 bg-emerald-500/10 rounded-lg">
                          <CheckCircle className="size-4 text-emerald-400" />
                          <span className="text-sm text-emerald-400">
                            Delivered on {new Date(parcel.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}

          {/* Footer */}
          <div className="text-center pt-8">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowRight className="size-4 rotate-180" />
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
