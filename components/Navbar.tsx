// components/Navbar.tsx
"use client";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { Sun, Moon, Upload, Download, Settings, HelpCircle, BarChart3, Trash } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="w-full px-6 py-3 bg-neutral-900 text-white flex flex-col justify-between items-center border-b border-neutral-800 shadow gap-10">
      {/* Branding */}
      <div className="text-xl font-semibold tracking-wide">
        <Link href="/">📈 DataViz Studio</Link>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-4 items-center">
        {/* File Upload */}
        <Button variant="outline" className="flex items-center gap-2 border-white text-white hover:bg-white hover:text-black text-sm">
          <Upload size={16} />
          Upload CSV
        </Button>

        {/* Export Chart */}
        <Button variant="outline" className="flex items-center gap-2 border-white text-white hover:bg-white hover:text-black text-sm">
          <Download size={16} />
          Export Chart
        </Button>

        {/* Reset Dashboard */}
        <Button variant="ghost" className="flex items-center gap-2 text-red-500 hover:bg-red-500/10 text-sm">
          <Trash size={16} />
          Reset
        </Button>

        {/* Dropdown Menu for Help, Docs, Feedback */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2 text-sm">
              <HelpCircle size={18} />
              Help
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <Link href="/docs">📘 Documentation</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="mailto:support@example.com">💬 Feedback</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/faq">❓ FAQ</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          title="Toggle Theme"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </Button>

        {/* User Settings Placeholder */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Settings size={18} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Log Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
};

export default Navbar;
