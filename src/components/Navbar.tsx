"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    {
      name: "About",
      submenu: [
        { title: "About", href: "/about", description: "Learn more about the conference." },
        { title: "Thrust Areas", href: "/thrust-areas", description: "Explore the key themes and topics." },
        { title: "Editorial Board", href: "/editorial-board", description: "Meet the esteemed editorial board." },
        { title: "Call for Papers", href: "/call-for-papers", description: "Information on submitting your research papers." },
        { title: "Guidelines", href: "/guidelines", description: "Important guidelines for participants." },
        { title: "Author", href: "/author", description: "Information and resources for authors." },
        { title: "Registration Info", href: "/registration-info", description: "Details about registration fees and deadlines." }, // New link
      ],
    },
    { name: "Program", href: "/program" }, // New top-level link
    { name: "Speakers", href: "/speakers" },
    { name: "News", href: "/news" },
    { name: "Calendar", href: "/calendar" },
    { name: "Contact", href: "/contact" },
    { name: "Register", href: "/register" },
  ];

  return (
    <nav className="bg-background/90 backdrop-blur-sm sticky top-0 z-50 border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold font-mono uppercase text-foreground hover:text-primary transition-colors">
          ICEPHSS’25
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {navLinks.map((link) => (
              <NavigationMenuItem key={link.name}>
                {link.submenu ? (
                  <>
                    <NavigationMenuTrigger className="text-muted-foreground hover:text-primary text-lg font-medium">
                      {link.name}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                        {link.submenu.map((item) => (
                          <ListItem
                            key={item.title}
                            title={item.title}
                            href={item.href}
                          >
                            {item.description}
                          </ListItem>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <Link href={link.href} legacyBehavior passHref>
                    <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "text-muted-foreground hover:text-primary text-lg font-medium")}>
                      {link.name}
                    </NavigationMenuLink>
                  </Link>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="text-2xl font-bold font-mono uppercase text-foreground">ICEPHSS’25</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <React.Fragment key={link.name}>
                    {link.submenu ? (
                      <>
                        <span className="text-lg font-medium text-foreground">{link.name}</span>
                        <ul className="ml-4 space-y-2">
                          {link.submenu.map((item) => (
                            <li key={item.title}>
                              <Link
                                href={item.href}
                                className="block text-muted-foreground hover:text-primary transition-colors text-base"
                                onClick={() => setIsSheetOpen(false)}
                              >
                                {item.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                        onClick={() => setIsSheetOpen(false)}
                      >
                        {link.name}
                      </Link>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";