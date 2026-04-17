'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useApp } from '@/contexts/app-context'
import { Button } from '@/components/ui/button'
import { Package, Truck, LogOut, User, LayoutDashboard, Warehouse, ClipboardList, PackagePlus, PackageCheck, PackageX } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavLink {
  href: string
  label: string
  icon: React.ReactNode
}

const ownerLinks: NavLink[] = [
  { href: '/owner', label: 'Dashboard', icon: <LayoutDashboard className="size-4" /> },
  { href: '/owner/parcels', label: 'All Parcels', icon: <Package className="size-4" /> },
  { href: '/owner/trucks', label: 'Trucks', icon: <Truck className="size-4" /> },
  { href: '/owner/inventory', label: 'Inventory', icon: <Warehouse className="size-4" /> },
]

const staffLinks: NavLink[] = [
  { href: '/staff', label: 'Dashboard', icon: <ClipboardList className="size-4" /> },
  { href: '/staff/add-parcel', label: 'Add Parcel', icon: <PackagePlus className="size-4" /> },
  { href: '/staff/load-truck', label: 'Load Truck', icon: <Package className="size-4" /> },
  { href: '/staff/unload-truck', label: 'Unload', icon: <PackageX className="size-4" /> },
  { href: '/staff/deliver', label: 'Deliver', icon: <PackageCheck className="size-4" /> },
]

export function NavHeader() {
  const { currentUser, logout } = useApp()
  const pathname = usePathname()

  if (!currentUser) return null

  const links = currentUser.role === 'OWNER' ? ownerLinks : currentUser.role === 'STAFF' ? staffLinks : []
  const roleLabel = currentUser.role === 'OWNER' ? 'Owner' : currentUser.role === 'STAFF' ? 'Staff' : 'Customer'

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-sm">
      <div className="flex h-14 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
              <Truck className="size-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground hidden sm:inline">ParcelTrack</span>
          </Link>

          {links.length > 0 && (
            <nav className="flex items-center gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  )}
                >
                  {link.icon}
                  <span className="hidden md:inline">{link.label}</span>
                </Link>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="size-4" />
            <span className="hidden sm:inline">{currentUser.name}</span>
            <span className="text-xs bg-secondary px-2 py-0.5 rounded-full">{roleLabel}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="text-muted-foreground hover:text-foreground"
          >
            <LogOut className="size-4" />
            <span className="hidden sm:inline ml-2">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
