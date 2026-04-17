'use client'

import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { PackagePlus, Package, PackageX, PackageCheck, Truck, ArrowRight } from 'lucide-react'

export default function StaffDashboard() {
  const { parcels, trucks } = useApp()

  const receivedCount = parcels.filter(p => p.status === 'RECEIVED').length
  const loadedCount = parcels.filter(p => p.status === 'LOADED' || p.status === 'IN_TRANSIT').length
  const unloadedCount = parcels.filter(p => p.status === 'UNLOADED').length

  const quickActions = [
    {
      href: '/staff/add-parcel',
      icon: <PackagePlus className="size-6 text-primary" />,
      title: 'Add Parcel',
      description: 'Register new parcel from customer',
      stat: null,
    },
    {
      href: '/staff/load-truck',
      icon: <Package className="size-6 text-primary" />,
      title: 'Load Truck',
      description: 'Load parcels into truck',
      stat: receivedCount > 0 ? `${receivedCount} ready` : null,
    },
    {
      href: '/staff/unload-truck',
      icon: <PackageX className="size-6 text-primary" />,
      title: 'Unload Truck',
      description: 'Unload parcels from truck',
      stat: loadedCount > 0 ? `${loadedCount} in trucks` : null,
    },
    {
      href: '/staff/deliver',
      icon: <PackageCheck className="size-6 text-primary" />,
      title: 'Deliver',
      description: 'Mark parcels as delivered',
      stat: unloadedCount > 0 ? `${unloadedCount} ready` : null,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Staff Dashboard</h1>
        <p className="text-muted-foreground">Manage parcels and truck operations</p>
      </div>

      {/* Truck Status */}
      <div className="grid md:grid-cols-2 gap-4">
        {trucks.map(truck => (
          <Card key={truck.id} className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                    <Truck className="size-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base text-foreground">{truck.name}</CardTitle>
                    <CardDescription className="text-xs">
                      {truck.currentLoad.length} parcels loaded
                    </CardDescription>
                  </div>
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
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map(action => (
            <Link key={action.href} href={action.href}>
              <Card className="bg-card border-border hover:border-primary/50 transition-colors h-full group">
                <CardContent className="pt-6">
                  <div className="flex flex-col h-full">
                    <div className="mb-4">
                      <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        {action.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground mb-1">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      {action.stat && (
                        <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                          {action.stat}
                        </span>
                      )}
                      <ArrowRight className="size-4 text-muted-foreground group-hover:text-primary ml-auto transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
