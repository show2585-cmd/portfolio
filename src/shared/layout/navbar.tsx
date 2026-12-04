import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { siteConfig } from '@/lib/site-config'
import { ThemeToggle } from '@/shared/theme-toggle'
import { Button } from '@/shared/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shared/ui/sheet'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/side-projects', label: 'Side Projects' },
  { to: '/agents', label: 'Agents' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <NavLink
          to="/"
          aria-label={`${siteConfig.name} 홈`}
          className="group flex items-center gap-2.5 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {/* 히어로 키오스크 타깃을 축소한 마크 */}
          <span
            className="relative flex size-7 items-center justify-center rounded-full border-2 border-signal transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"
            aria-hidden="true"
          >
            <span className="flex size-3.5 items-center justify-center rounded-full border border-signal/60">
              <span className="size-1 rounded-full bg-signal" />
            </span>
          </span>
          <span className="flex items-baseline gap-2">
            <span className="text-[0.95rem] font-semibold tracking-tight">
              {siteConfig.name}
            </span>
            <span className="hidden text-xs text-muted-foreground md:inline">
              Frontend Developer
            </span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-2 sm:flex">
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-md px-3 py-1.5 text-[0.85rem] font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50',
                    'after:absolute after:inset-x-3 after:-bottom-[0.6rem] after:h-0.5 after:scale-x-0 after:rounded-full after:bg-signal after:transition-transform after:duration-300 motion-reduce:after:transition-none',
                    isActive && 'text-foreground after:scale-x-100',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 sm:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" aria-label="메뉴 열기" />}
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>{siteConfig.name}</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                        isActive && 'bg-muted text-foreground',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
