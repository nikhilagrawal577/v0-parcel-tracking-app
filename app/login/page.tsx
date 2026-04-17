'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Truck, ArrowLeft, Shield, Users, Phone } from 'lucide-react'
import Link from 'next/link'
import type { UserRole } from '@/lib/types'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { login, currentUser } = useApp()
  
  const roleParam = searchParams.get('role') as 'owner' | 'staff' | 'customer' | null
  const [credential, setCredential] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const role: UserRole | null = roleParam === 'owner' ? 'OWNER' : roleParam === 'staff' ? 'STAFF' : roleParam === 'customer' ? 'CUSTOMER' : null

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

  useEffect(() => {
    if (!role) {
      router.push('/')
    }
  }, [role, router])

  if (!role) {
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Small delay for UX
    await new Promise(resolve => setTimeout(resolve, 300))

    const success = login(role, credential)
    
    if (success) {
      if (role === 'OWNER') {
        router.push('/owner')
      } else if (role === 'STAFF') {
        router.push('/staff')
      } else {
        router.push('/customer')
      }
    } else {
      if (role === 'CUSTOMER') {
        setError('No parcels found for this phone number')
      } else {
        setError('Invalid PIN code')
      }
      setIsLoading(false)
    }
  }

  const roleConfig = {
    OWNER: {
      icon: <Shield className="size-6 text-primary" />,
      title: 'Owner Login',
      description: 'Enter your PIN to access the dashboard',
      inputLabel: 'PIN Code',
      inputPlaceholder: 'Enter 4-digit PIN',
      inputType: 'password',
    },
    STAFF: {
      icon: <Users className="size-6 text-primary" />,
      title: 'Staff Login',
      description: 'Enter your PIN to start working',
      inputLabel: 'PIN Code',
      inputPlaceholder: 'Enter 4-digit PIN',
      inputType: 'password',
    },
    CUSTOMER: {
      icon: <Phone className="size-6 text-primary" />,
      title: 'Track Your Parcel',
      description: 'Enter your phone number to view parcels',
      inputLabel: 'Phone Number',
      inputPlaceholder: 'Enter your phone number',
      inputType: 'tel',
    },
  }

  const config = roleConfig[role]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary">
              <Truck className="size-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-semibold text-lg text-foreground">ParcelTrack</h1>
              <p className="text-xs text-muted-foreground">Transport Management System</p>
            </div>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to home
          </Link>

          <Card className="bg-card border-border">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
                {config.icon}
              </div>
              <CardTitle className="text-foreground">{config.title}</CardTitle>
              <CardDescription>{config.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="credential" className="text-foreground">
                    {config.inputLabel}
                  </Label>
                  <Input
                    id="credential"
                    type={config.inputType}
                    placeholder={config.inputPlaceholder}
                    value={credential}
                    onChange={(e) => setCredential(e.target.value)}
                    className="bg-input border-border text-foreground"
                    required
                    autoFocus
                  />
                </div>

                {error && (
                  <p className="text-sm text-destructive">{error}</p>
                )}

                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={isLoading || !credential}
                >
                  {isLoading ? 'Verifying...' : role === 'CUSTOMER' ? 'Track Parcels' : 'Login'}
                </Button>
              </form>

              {role !== 'CUSTOMER' && (
                <div className="mt-6 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground text-center">
                    Demo PIN: {role === 'OWNER' ? '1234' : '5678'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}
