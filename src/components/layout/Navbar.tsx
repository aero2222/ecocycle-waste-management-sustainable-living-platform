import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, User, Leaf, Menu as MenuIcon, X, ScanLine, LayoutDashboard, MessageSquare, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
export function Navbar() {
  const location = useLocation();
  const settings = useAppStore((s) => s.settings);
  const user = useAppStore((s) => s.user);
  const setUser = useAppStore((s) => s.setUser);
  const siteName = settings?.siteName ?? 'EcoCycle';
  const handleLogin = () => {
    // Mock login for demo
    setUser({ id: 'u1', name: 'Demo User', role: 'admin' });
  };
  const handleLogout = () => {
    setUser(null);
  };
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-2xl text-primary hover:opacity-80 transition-opacity">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
            <Leaf className="w-5 h-5" />
          </div>
          <span className="hidden sm:inline-block">{siteName}</span>
        </Link>
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link to="/">
                  <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent")}>
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent">Inspiration</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-primary/50 to-primary p-6 no-underline outline-none focus:shadow-md"
                          to="/creations"
                        >
                          <Leaf className="h-6 w-6 text-white" />
                          <div className="mb-2 mt-4 text-lg font-medium text-white">
                            Recycled Creations
                          </div>
                          <p className="text-sm leading-tight text-white/90">
                            Discover amazing DIY projects made from everyday waste.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <Link to="/creations" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Latest Projects</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Fresh ideas from the community.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <Link to="/forum" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Community Forum</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Discuss tips, tricks, and events.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <Link to="/scanner" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                          <div className="text-sm font-medium leading-none">Smart Scanner</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Identify waste with AI.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/scanner">
                  <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent")}>
                    Smart Scanner
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/forum">
                  <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent")}>
                    Community
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link to="/about">
                  <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "bg-transparent")}>
                    About
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          {/* Search Bar */}
          <div className="relative w-full max-w-xs hidden lg:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search ideas..."
              className="w-full bg-secondary/50 pl-9 rounded-full border-none focus-visible:ring-1 focus-visible:ring-primary"
            />
          </div>
        </div>
        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle className="relative top-0 right-0" />
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/dashboard">
                <Button variant="ghost" size="sm" className="hidden sm:flex gap-2 rounded-full">
                  <User className="h-4 w-4" />
                  {user.name}
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button onClick={handleLogin} size="sm" className="hidden sm:flex rounded-full px-6">
              Sign In
            </Button>
          )}
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <MenuIcon className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 py-6">
                <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl text-primary">
                  <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                    <Leaf className="w-5 h-5" />
                  </div>
                  {siteName}
                </Link>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search..."
                    className="w-full bg-secondary/50 pl-9 rounded-full"
                  />
                </div>
                <nav className="flex flex-col gap-4">
                  <SheetClose asChild>
                    <Link to="/" className="text-lg font-medium hover:text-primary transition-colors">
                      Home
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/creations" className="text-lg font-medium hover:text-primary transition-colors">
                      Recycled Creations
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/scanner" className="text-lg font-medium hover:text-primary transition-colors flex items-center gap-2">
                      <ScanLine className="w-4 h-4" />
                      Smart Scanner
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/forum" className="text-lg font-medium hover:text-primary transition-colors flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Community Forum
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/about" className="text-lg font-medium hover:text-primary transition-colors flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      About Us
                    </Link>
                  </SheetClose>
                  {user && (
                    <SheetClose asChild>
                      <Link to="/dashboard" className="text-lg font-medium hover:text-primary transition-colors flex items-center gap-2">
                        <LayoutDashboard className="w-4 h-4" />
                        My Dashboard
                      </Link>
                    </SheetClose>
                  )}
                  <SheetClose asChild>
                    <Link to="/admin" className="text-lg font-medium hover:text-primary transition-colors">
                      Admin CMS
                    </Link>
                  </SheetClose>
                </nav>
                <div className="mt-auto pt-6 border-t">
                  {user ? (
                    <Button onClick={handleLogout} variant="outline" className="w-full justify-start gap-2">
                      <User className="h-4 w-4" />
                      Sign Out
                    </Button>
                  ) : (
                    <Button onClick={handleLogin} className="w-full">
                      Sign In
                    </Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}