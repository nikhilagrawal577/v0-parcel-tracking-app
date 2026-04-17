'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useApp } from '@/contexts/app-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, PackagePlus, Check, UserPlus, Package } from 'lucide-react'
import Link from 'next/link'

export default function AddParcelPage() {
  const router = useRouter()
  const { addParcel, addMultipleParcels, addContact, contacts } = useApp()
  
  // Separate contacts by city
  const raipurContacts = useMemo(() => contacts.filter(c => c.city === 'RAIPUR'), [contacts])
  const khariarContacts = useMemo(() => contacts.filter(c => c.city === 'KHARIAR'), [contacts])
  
  const [formData, setFormData] = useState({
    senderName: '',
    senderPhone: '',
    receiverName: '',
    receiverPhone: '',
    destination: '',
    weight: '',
    parcelCount: '1',
  })
  
  const [selectedSender, setSelectedSender] = useState<string>('')
  const [selectedReceiver, setSelectedReceiver] = useState<string>('')
  const [showNewSender, setShowNewSender] = useState(false)
  const [showNewReceiver, setShowNewReceiver] = useState(false)
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState<{ trackingIds: string[]; count: number } | null>(null)

  const handleSenderSelect = (contactId: string) => {
    if (contactId === 'new') {
      setShowNewSender(true)
      setSelectedSender('')
      setFormData(prev => ({ ...prev, senderName: '', senderPhone: '' }))
    } else {
      setShowNewSender(false)
      setSelectedSender(contactId)
      const contact = contacts.find(c => c.id === contactId)
      if (contact) {
        setFormData(prev => ({
          ...prev,
          senderName: contact.name,
          senderPhone: contact.phone,
        }))
      }
    }
    setSuccess(null)
  }

  const handleReceiverSelect = (contactId: string) => {
    if (contactId === 'new') {
      setShowNewReceiver(true)
      setSelectedReceiver('')
      setFormData(prev => ({ ...prev, receiverName: '', receiverPhone: '', destination: '' }))
    } else {
      setShowNewReceiver(false)
      setSelectedReceiver(contactId)
      const contact = contacts.find(c => c.id === contactId)
      if (contact) {
        setFormData(prev => ({
          ...prev,
          receiverName: contact.name,
          receiverPhone: contact.phone,
          destination: contact.address,
        }))
      }
    }
    setSuccess(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise(resolve => setTimeout(resolve, 300))

    const parcelData = {
      senderName: formData.senderName,
      senderPhone: formData.senderPhone,
      receiverName: formData.receiverName,
      receiverPhone: formData.receiverPhone,
      destination: formData.destination,
      weight: parseFloat(formData.weight) || 0,
    }

    const count = parseInt(formData.parcelCount, 10) || 1
    
    // Save new contacts if they were added
    if (showNewSender && formData.senderName && formData.senderPhone) {
      addContact({
        name: formData.senderName,
        phone: formData.senderPhone,
        address: 'Raipur',
        city: 'RAIPUR',
      })
    }
    
    if (showNewReceiver && formData.receiverName && formData.receiverPhone) {
      addContact({
        name: formData.receiverName,
        phone: formData.receiverPhone,
        address: formData.destination,
        city: 'KHARIAR',
      })
    }

    if (count === 1) {
      const parcel = addParcel(parcelData)
      setSuccess({ trackingIds: [parcel.trackingId], count: 1 })
    } else {
      const parcels = addMultipleParcels(parcelData, count)
      setSuccess({ 
        trackingIds: parcels.map(p => p.trackingId),
        count: parcels.length 
      })
    }

    setIsSubmitting(false)

    // Reset form
    setFormData({
      senderName: '',
      senderPhone: '',
      receiverName: '',
      receiverPhone: '',
      destination: '',
      weight: '',
      parcelCount: '1',
    })
    setSelectedSender('')
    setSelectedReceiver('')
    setShowNewSender(false)
    setShowNewReceiver(false)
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
              <CardDescription>Register parcels from customer drop-off</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {success && (
            <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <Check className="size-5 text-emerald-500" />
                <p className="font-medium text-emerald-400">
                  {success.count} Parcel{success.count > 1 ? 's' : ''} Added Successfully!
                </p>
              </div>
              <div className="text-sm text-muted-foreground">
                <span>Tracking ID{success.count > 1 ? 's' : ''}: </span>
                {success.count <= 3 ? (
                  <span className="font-mono text-foreground">
                    {success.trackingIds.join(', ')}
                  </span>
                ) : (
                  <span className="font-mono text-foreground">
                    {success.trackingIds[0]} - {success.trackingIds[success.trackingIds.length - 1]}
                  </span>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Sender Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                <UserPlus className="size-4" />
                Sender Information (Raipur)
              </h3>
              
              <div className="space-y-2">
                <Label className="text-foreground">Select Sender</Label>
                <Select value={selectedSender || (showNewSender ? 'new' : '')} onValueChange={handleSenderSelect}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose from contacts or add new" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">
                      <span className="flex items-center gap-2">
                        <UserPlus className="size-4" />
                        Add New Sender
                      </span>
                    </SelectItem>
                    {raipurContacts.map(contact => (
                      <SelectItem key={contact.id} value={contact.id}>
                        <span className="flex flex-col">
                          <span>{contact.name}</span>
                          <span className="text-xs text-muted-foreground">{contact.phone} - {contact.address}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {(showNewSender || selectedSender) && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="senderName" className="text-foreground">Name</Label>
                    <Input
                      id="senderName"
                      placeholder="Sender name"
                      value={formData.senderName}
                      onChange={handleChange('senderName')}
                      className="bg-input border-border text-foreground"
                      disabled={!showNewSender && !!selectedSender}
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
                      disabled={!showNewSender && !!selectedSender}
                      required
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Receiver Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                <UserPlus className="size-4" />
                Receiver Information (Khariar)
              </h3>
              
              <div className="space-y-2">
                <Label className="text-foreground">Select Receiver</Label>
                <Select value={selectedReceiver || (showNewReceiver ? 'new' : '')} onValueChange={handleReceiverSelect}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue placeholder="Choose from contacts or add new" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">
                      <span className="flex items-center gap-2">
                        <UserPlus className="size-4" />
                        Add New Receiver
                      </span>
                    </SelectItem>
                    {khariarContacts.map(contact => (
                      <SelectItem key={contact.id} value={contact.id}>
                        <span className="flex flex-col">
                          <span>{contact.name}</span>
                          <span className="text-xs text-muted-foreground">{contact.phone} - {contact.address}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {(showNewReceiver || selectedReceiver) && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="receiverName" className="text-foreground">Name</Label>
                      <Input
                        id="receiverName"
                        placeholder="Receiver name"
                        value={formData.receiverName}
                        onChange={handleChange('receiverName')}
                        className="bg-input border-border text-foreground"
                        disabled={!showNewReceiver && !!selectedReceiver}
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
                        disabled={!showNewReceiver && !!selectedReceiver}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="destination" className="text-foreground">Destination Address</Label>
                    <Input
                      id="destination"
                      placeholder="Shop/Warehouse address in Khariar"
                      value={formData.destination}
                      onChange={handleChange('destination')}
                      className="bg-input border-border text-foreground"
                      disabled={!showNewReceiver && !!selectedReceiver}
                      required
                    />
                  </div>
                </>
              )}
            </div>

            {/* Parcel Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-2">
                <Package className="size-4" />
                Parcel Details
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="weight" className="text-foreground">Weight per Parcel (kg)</Label>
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
                <div className="space-y-2">
                  <Label htmlFor="parcelCount" className="text-foreground">Number of Parcels</Label>
                  <Input
                    id="parcelCount"
                    type="number"
                    min="1"
                    max="100"
                    placeholder="Number of parcels"
                    value={formData.parcelCount}
                    onChange={handleChange('parcelCount')}
                    className="bg-input border-border text-foreground"
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Create multiple parcels with same sender/receiver (max 100)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                type="submit"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isSubmitting || !formData.senderName || !formData.receiverName}
              >
                {isSubmitting ? 'Adding...' : `Add ${parseInt(formData.parcelCount, 10) > 1 ? `${formData.parcelCount} Parcels` : 'Parcel'}`}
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
