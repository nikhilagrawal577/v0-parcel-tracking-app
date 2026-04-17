import type { Parcel } from '@/lib/types'
import { StatusBadge } from './status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, User, Phone, MapPin, Scale } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ParcelCardProps {
  parcel: Parcel
  className?: string
  showActions?: React.ReactNode
}

export function ParcelCard({ parcel, className, showActions }: ParcelCardProps) {
  return (
    <Card className={cn('bg-card border-border', className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base font-medium">
            <Package className="size-4 text-primary" />
            {parcel.trackingId}
          </CardTitle>
          <StatusBadge status={parcel.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Sender</p>
            <div className="flex items-center gap-2">
              <User className="size-3.5 text-muted-foreground" />
              <span className="text-foreground">{parcel.senderName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="size-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">{parcel.senderPhone}</span>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Receiver</p>
            <div className="flex items-center gap-2">
              <User className="size-3.5 text-muted-foreground" />
              <span className="text-foreground">{parcel.receiverName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="size-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">{parcel.receiverPhone}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <MapPin className="size-3.5 text-muted-foreground flex-shrink-0" />
          <span className="text-muted-foreground line-clamp-1">{parcel.destination}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Scale className="size-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">{parcel.weight} kg</span>
          </div>
          {parcel.truckId && (
            <span className="text-xs bg-secondary px-2 py-0.5 rounded-full text-secondary-foreground">
              {parcel.truckId === 'truck-1' ? 'Truck 1' : 'Truck 2'}
            </span>
          )}
        </div>

        {showActions && <div className="pt-2 border-t border-border">{showActions}</div>}
      </CardContent>
    </Card>
  )
}
