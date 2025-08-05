'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BrainCircuit,
  Crown,
  Dumbbell,
  LayoutGrid,
  Library,
  LogOut,
  Newspaper,
  Quote,
  Settings,
  Sparkles,
  SpellCheck,
  Target,
  User,
  Youtube,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { Toaster } from '@/components/ui/toaster';
import { BannerAd } from '@/components/banner-ad';

const menuItems = [
  { href: '/dashboard', icon: LayoutGrid, label: 'Home' },
  { href: '/dashboard/profile', icon: User, label: 'Profile' },
  { href: '/dashboard/doubts', icon: Sparkles, label: 'AI Doubt Solver' },
  { href: '/dashboard/quotes', icon: Quote, label: 'Motivational Quotes' },
  { href: '/dashboard/library', icon: Library, label: 'PDF Library' },
  { href: '/dashboard/practice', icon: Dumbbell, label: 'Practice Zone' },
  { href: '/dashboard/quizzes', icon: BrainCircuit, label: 'Quiz Zone' },
  { href: '/dashboard/videos', icon: Youtube, label: 'Video Lectures' },
  { href: '/dashboard/newspaper', icon: Newspaper, label: 'Daily Newspaper' },
  { href: '/dashboard/vocabulary', icon: SpellCheck, label: 'Vocabulary Builder' },
  { href: '/dashboard/tracker', icon: Target, label: 'Target Tracker' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="min-h-screen lg:flex">
        <Sidebar collapsible="icon" className="hidden lg:flex">
          <SidebarContent>
            <SidebarHeader>
              <Logo className="h-10 w-10 text-primary" />
            </SidebarHeader>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href} legacyBehavior passHref>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      tooltip={item.label}
                    >
                      <a>
                        <item.icon />
                        <span>{item.label}</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Go Premium">
                  <Crown />
                  <span>Go Premium</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6 lg:justify-end">
            <div className="lg:hidden">
              <SidebarTrigger />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar>
                    <AvatarImage src="https://placehold.co/100x100.png" alt="@user" />
                    <AvatarFallback>AK</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <p>Akash Kumar</p>
                  <p className="text-xs text-muted-foreground font-normal">
                    akashkumar120820004@gmail.com
                  </p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/dashboard/profile" passHref>
                  <DropdownMenuItem>
                    <User className="mr-2" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuItem>
                  <Settings className="mr-2" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <Link href="/login" passHref>
                  <DropdownMenuItem>
                    <LogOut className="mr-2" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </Link>
              </DropdownMenuContent>
            </DropdownMenu>
          </header>
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">
            {children}
          </main>
          <footer className="p-4 sm:p-6 pt-0">
             <BannerAd />
          </footer>
        </div>
      </div>
      <Toaster />
    </SidebarProvider>
  );
}
