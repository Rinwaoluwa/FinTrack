"use client"

import { Search, Grid3X3, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Sidebar } from "./sidebar"
import Image from "next/image"


export function Header() {
  return (
    <header className="h-16 bg-white px-6 flex items-center justify-between animate-fade-in-up">
      <div className="flex items-center">
        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden h-8 w-8 hover-scale button-press transition-all-smooth"
            >
              <Menu className="h-5 w-5 transition-transform-smooth" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 animate-slide-in-right">
            <Sidebar />
          </SheetContent>
        </Sheet>

        {/* Logo */}
        {/* hover-scale transition-all-smooth  */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <Image
            src="/svgs/logo.svg"
            alt="FinTrack"
            width={112}
            height={32}
            className="transition-transform-smooth group-hover:scale-105"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Search icon */}
        <Button variant="ghost" size="icon" className="h-8 w-8 hover-scale button-press transition-all-smooth group">
          <Image
            src="/svgs/search-icon.svg"
            alt="SearchIcon"
            width={18}
            height={18}
            className="h-5 w-5 text-gray-500 transition-all-smooth group-hover:scale-110"
          />
        </Button>

        {/* Grid icon */}
        <Button variant="ghost" size="icon" className="h-8 w-8 hover-scale button-press transition-all-smooth group">
          <Image
            src="/svgs/icon.svg"
            alt="Menu"
            width={112}
            height={32}
            className="h-5 w-5 text-gray-500 transition-all-smooth group-hover:scale-110"
          />
        </Button>

        {/* User avatar */}
        <Avatar className="h-10 w-10 hover-scale transition-all-smooth cursor-pointer hover-glow">
          <AvatarImage src="/profile.png" />
          <AvatarFallback className="transition-colors-smooth hover:bg-teal-100">U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
