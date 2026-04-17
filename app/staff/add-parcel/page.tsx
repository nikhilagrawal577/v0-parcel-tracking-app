'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, PackagePlus, Check } from 'lucide-react'
import Link from 'next/link'

export default function AddParcelPage() {
  const router = useRouter()
  const { addParcel } = useApp()
  
  const [formData, setFormData] = useState({
    senderName: '',
    senderPhone: '',
    receiverName: '',
    receiverPhone: '',
    destination: '',
    weight: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise(resolve => setTimeout(resolve, 300))

    const parcel = addParcel({
      senderName: formData.senderName,
      senderPhone: formData.senderPhone,
      receiverName: formData.receiverName,
      receiverPhone: formData.receiverPhone,
      destination: formData.destination,
      weight: parseFloat(formData.weight) || 0,
    })

    setSuccess(parcel.trackingId)
    setIsSubmitting(false)

    // Reset form
    setFormData({
      senderName: '',
      senderPhone: '',
      receiverName: '',
      receiverPhone: '',
      destination: '',
      weight: '',
    })
  }

  const handleChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }))
    setSuccess(null)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href="/staff"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <PackagePlus className="size-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-foreground">Add New Parcel</CardTitle>
              <CardDescription>Register a new parcel from customer</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {success && (
            <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-3">
              <Check className="size-5 text-emerald-500" />
              <div>
                <p className="font-medium text-emerald-400">Parcel Added Successfully!</p>
                <p className="text-sm text-muted-foreground">Tracking ID: <span className="font-mono text-foreground">{success}</span></p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Sender Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Sender Information</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="senderName" className="text-foreground">Name</Label>
                  <Input
                    id="senderName"
                    placeholder="Sender name"
                    value={formData.senderName}
                    onChange={handleChange('senderName')}
                    className="bg-input border-border text-foreground"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="senderPhone" className="text-foreground">Phone</Label>
                  <Input
                    id="senderPhone"
                    type="tel"
                    placeholder="Phone number"
                    value={formData.senderPhone}
                    onChange={handleChange('senderPhone')}
                    className="bg-input border-border text-foreground"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Receiver Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Receiver Information</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="receiverName" className="text-foreground">Name</Label>
                  <Input
                    id="receiverName"
                    placeholder="Receiver name"
                    value={formData.receiverName}
                    onChange={handleChange('receiverName')}
                    className="bg-input border-border text-foreground"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="receiverPhone" className="text-foreground">Phone</Label>
                  <Input
                    id="receiverPhone"
                    type="tel"
                    placeholder="Phone number"
                    value={formData.receiverPhone}
                    onChange={handleChange('receiverPhone')}
                    className="bg-input border-border text-foreground"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Destination & Weight */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Parcel Details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="destination" className="text-foreground">Destination Address</Label>
                  <Input
                    id="destination"
                    placeholder="Shop/Warehouse address in Khariar"
                    value={formData.destination}
                    onChange={handleChange('destination')}
                    className="bg-input border-border text-foreground"
                    required
                  />
                </div>
                <div className="space-y-2 max-w-xs">
                  <Label htmlFor="weight" className="text-foreground">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    min="0.1"
                    placeholder="Weight in kg"
                    value={formData.weight}
                    onChange={handleChange('weight')}
                    className="bg-input border-border text-foreground"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Adding...' : 'Add Parcel'}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="border-border"
                onClick={() => router.push('/staff')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
