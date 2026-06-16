"use client";

import React, { useState, useEffect, memo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { BsChevronDown } from "react-icons/bs";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

// Types for better maintainability
interface SubMenuItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: SubMenuItem[];
}

// Single Source of Truth for Menu Data
const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Why Converged Identity", href: "#" },
  { label: "Platform", href: "#" },
  { label: "Products", href: "#" },
  {
    label: "Industry",
    href: "#",
    children: [{ label: "BFSI", href: "/industry/bfsi" }],
  },
  { label: "Customer", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Partners", href: "#" },
  { label: "About Us", href: "/about-us" },
  { label: "Careers", href: "/career" },
];

interface MenuMobileProps {
  isOpen: boolean;
  onClose: () => void;
}

// Animation Variants defined outside for performance and clarity
const menuVariants = {
  closed: {
    x: "100%",
    transition: { type: "spring", stiffness: 300, damping: 30 }
  },
  open: {
    x: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 }
  },
};

const itemVariants = {
  closed: { opacity: 0, x: 20 },
  open: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, duration: 0.3 },
  }),
};

const MenuMobile = memo(({ isOpen, onClose }: MenuMobileProps) => {
  const pathname = usePathname();
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);

  // Close submenu when the main menu closes
  useEffect(() => {
    if (!isOpen) setActiveSubMenu(null);
  }, [isOpen]);

  const toggleSubMenu = (label: string) => {
    setActiveSubMenu(activeSubMenu === label ? null : label);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment key="mobile-menu-fragment">
          {/* Backdrop */}
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] xl:hidden"
          />

          {/* Menu Drawer */}
          <motion.div
            key="menu-drawer"
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed top-0 right-0 w-[300px] h-full bg-[#040404] border-l border-white/10 z-[100] xl:hidden flex flex-col"
          >
            {/* Header (Optional, for brand consistency) */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <span className="text-white font-medium tracking-tight">Menu</span>
              <button onClick={onClose} className="text-white/60 hover:text-white">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4">
              <nav className="flex flex-col gap-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    custom={i}
                    variants={itemVariants}
                    className="flex flex-col"
                  >
                    {link.children ? (
                      <>
                        <button
                          onClick={() => toggleSubMenu(link.label)}
                          className={cn(
                            "flex items-center justify-between w-full py-4 px-4 rounded-lg transition-all",
                            activeSubMenu === link.label ? "bg-white/5 text-white" : "text-white/70 hover:text-white"
                          )}
                        >
                          <span className="text-lg font-light tracking-tight uppercase">
                            {link.label}
                          </span>
                          <BsChevronDown
                            className={cn(
                              "w-4 h-4 transition-transform duration-300",
                              activeSubMenu === link.label ? "rotate-180" : ""
                            )}
                          />
                        </button>

                        <AnimatePresence>
                          {activeSubMenu === link.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="flex flex-col gap-2 pl-6 py-2 border-l-2 border-white/10 ml-4 mt-1 mb-2">
                                {link.children.map((child) => (
                                  <Link
                                    key={child.label}
                                    href={child.href}
                                    onClick={onClose}
                                    className={cn(
                                      "py-2 text-base transition-colors",
                                      pathname === child.href ? "text-white font-medium" : "text-white/60 hover:text-white"
                                    )}
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className={cn(
                          "py-4 px-4 text-lg font-light tracking-tight uppercase rounded-lg transition-all",
                          pathname === link.href ? "bg-white/5 text-white font-normal" : "text-white/70 hover:text-white"
                        )}
                      >
                        {link.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </nav>
            </div>

            {/* Footer Actions */}
            <div className="p-6 border-t border-white/10 bg-white/5 space-y-4">
              <Link
                href="#"
                onClick={onClose}
                className="flex items-center justify-center w-full py-3 border border-white/20 rounded-lg text-white hover:bg-white/10 transition-all"
              >
                Contact Us
              </Link>
              <Link
                href="#"
                onClick={onClose}
                className="flex items-center justify-center w-full py-3 bg-[#FAFAFA] text-black rounded-lg hover:bg-white transition-all font-medium"
              >
                Request Demo
              </Link>
            </div>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
});

MenuMobile.displayName = "MenuMobile";

export default MenuMobile;
