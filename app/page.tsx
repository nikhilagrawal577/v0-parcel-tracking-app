'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Truck, Shield, Users, Phone } from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const { currentUser } = useApp()

  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'OWNER') {
        router.push('/owner')
      } else if (currentUser.role === 'STAFF') {
        router.push('/staff')
      } else if (currentUser.role === 'CUSTOMER') {
        router.push('/customer')
      }
    }
  }, [currentUser, router])

  if (currentUser) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Redirecting...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary">
            <Truck className="size-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold text-lg text-foreground">ParcelTrack</h1>
            <p className="text-xs text-muted-foreground">Transport Management System</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">
            Track Your Parcels Across Cities
          </h2>
          <p className="text-muted-foreground text-lg text-pretty">
            Monitor shipments from Raipur to Khariar. Real-time tracking for owners, staff, and customers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Owner Card */}
          <Card className="bg-card border-border hover:border-primary/50 transition-colors group">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Shield className="size-7 text-primary" />
              </div>
              <CardTitle className="text-foreground">Owner</CardTitle>
              <CardDescription>
                View all data, trucks, parcels, and inventory
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => router.push('/login?role=owner')}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Owner Login
              </Button>
            </CardContent>
          </Card>

          {/* Staff Card */}
          <Card className="bg-card border-border hover:border-primary/50 transition-colors group">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Users className="size-7 text-primary" />
              </div>
              <CardTitle className="text-foreground">Staff</CardTitle>
              <CardDescription>
                Add parcels, load/unload trucks, deliver
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => router.push('/login?role=staff')}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Staff Login
              </Button>
            </CardContent>
          </Card>

          {/* Customer Card */}
          <Card className="bg-card border-border hover:border-primary/50 transition-colors group">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Phone className="size-7 text-primary" />
              </div>
              <CardTitle className="text-foreground">Customer</CardTitle>
              <CardDescription>
                Track your parcels with phone number
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => router.push('/login?role=customer')}
                variant="outline"
                className="w-full border-border hover:bg-secondary"
              >
                Track Parcel
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Demo Info */}
        <div className="mt-12 max-w-2xl mx-auto text-center">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-medium text-foreground mb-3">Demo Credentials</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Owner PIN</p>
                <p className="font-mono text-foreground">1234</p>
              </div>
              <div>
                <p className="text-muted-foreground">Staff PIN</p>
                <p className="font-mono text-foreground">5678</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
