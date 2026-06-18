"use client";

import { useState, memo, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Menu, Plus, ArrowRight, ChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  GarnetIcon, BFSI_Icon, EMP_Icon, Govt_Icon, HC_Icon,
  IAM_Icon, IndMgf_Icon, ITDR_Icon, ITES_Icon, MFA_Icon,
  PAM_Icon, Resource_Icon, SM_Icon, SSO_Icon, User_Icon
} from "@/utils/icons";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import type { NavLink } from "@/types/global.types";

// ─── Icon resolver — maps CMS icon name to local SVG component ────────────
type IconComponent = React.ComponentType<{ className?: string }>;

const ICON_MAP: Record<string, IconComponent> = {
  GarnetIcon,
  BFSI_Icon,
  EMP_Icon,
  Govt_Icon,
  HC_Icon,
  IAM_Icon,
  IndMgf_Icon,
  ITDR_Icon,
  ITES_Icon,
  MFA_Icon,
  PAM_Icon,
  Resource_Icon,
  SM_Icon,
  SSO_Icon,
  User_Icon,
};

function resolveIcon(iconName: string): IconComponent {
  return ICON_MAP[iconName] ?? GarnetIcon;
}



// ─── Props ────────────────────────────────────────────────────────────────
interface HeaderProps {
  logoUrl?: string;
  logoAlt?: string;
  navLinks?: NavLink[];
}

// ─── MobileNavItem ────────────────────────────────────────────────────────
const MobileNavItem = ({ link, setIsOpen }: { link: NavLink; setIsOpen: (val: boolean) => void }) => {
  const pathname = usePathname();
  const hasChildren = link.children && link.children.length > 0;
  const [isLinkOpen, setIsLinkOpen] = useState(false);

  const isActive = () => {
    if (link.children) {
      return link.children.some((child) => {
        if (child.href === "/coming-soon") return false;
        return child.href !== "/" && pathname.startsWith(child.href);
      });
    }
    if (link.href && link.href !== "#") {
      if (link.href === "/") return pathname === "/";
      if (link.href === "/coming-soon") return false;
      return pathname.startsWith(link.href);
    }
    return false;
  };

  return (
    <div className="flex flex-col">
      {hasChildren ? (
        <>
          <button
            onClick={() => setIsLinkOpen(!isLinkOpen)}
            className={cn(
              "flex items-center justify-between text-lg font-light tracking-[-0.02em] transition-colors py-2 w-full text-left",
              isActive() ? "text-white" : "text-white/70 hover:text-white"
            )}
          >
            <span>{link.label}</span>
            <motion.div
              animate={{ rotate: isLinkOpen ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5 text-white/40" />
            </motion.div>
          </button>
          <AnimatePresence>
            {isLinkOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="flex flex-col gap-2 pl-4 py-2 border-l border-white/10 ml-1">
                  {link.children?.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={() => setIsOpen(false)}
                      className="flex flex-col gap-1 py-2 group"
                    >
                      <div className={cn(
                        "text-[16px] font-medium tracking-normal leading-[1.5] transition-colors flex items-center gap-2",
                        pathname.startsWith(child.href) && child.href !== "/coming-soon" ? "text-white" : "text-white/60 hover:text-white"
                      )}>
                        <div className={cn(
                          "w-1 h-1 rounded-full transition-colors",
                          pathname.startsWith(child.href) && child.href !== "/coming-soon" ? "bg-[#ED1B24]" : "bg-white/20 group-hover:bg-[#ED1B24]"
                        )} />
                        {child.label}
                      </div>
                      {child.description && (
                        <span className="text-white/40 text-[14px] pl-3 leading-[1.5] font-medium tracking-normal">{child.description}</span>
                      )}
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
          onClick={() => setIsOpen(false)}
          className={cn(
            "text-lg font-light tracking-[-0.02em] transition-colors py-2",
            isActive() ? "text-white" : "text-white/70 hover:text-white"
          )}
        >
          {link.label}
        </Link>
      )}
    </div>
  );
};

// ─── Header ───────────────────────────────────────────────────────────────
const Header = memo(({
  logoUrl,
  logoAlt = "Garnet logo",
  navLinks,
}: HeaderProps) => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const rawLinks = navLinks ?? [];
  const hasCompliances = rawLinks.some(link => link.label.toLowerCase() === "compliances");
  
  let processedLinks = rawLinks.map((link) => {
    if (link.label.toLowerCase() === "compliances") {
      return {
        ...link,
        isMegaMenu: true,
        megaMenuTitle: "Compliances",
        children: [
          { label: "Garnet DORA", description: "Identity Security for DORA Compliance", href: "/compliances/garnet-dora", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
          { label: "Garnet DPDP", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
          { label: "Garnet Essential Eight", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
          { label: "Garnet GDPR", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
          { label: "Garnet ISO27001", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
          { label: "Garnet ISO27018", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
          { label: "Garnet NIST CSF", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
          { label: "Garnet PCI DSS", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
          { label: "Garnet SOC2 Type2", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
        ],
      };
    }
    return link;
  });

  if (!hasCompliances) {
    const compliancesLink = {
      label: "Compliances",
      href: "#",
      isMegaMenu: true,
      megaMenuTitle: "Compliances",
      children: [
        { label: "Garnet DORA", description: "Identity Security for DORA Compliance", href: "/compliances/garnet-dora", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
        { label: "Garnet DPDP", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
        { label: "Garnet Essential Eight", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
        { label: "Garnet GDPR", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
        { label: "Garnet ISO27001", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
        { label: "Garnet ISO27018", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
        { label: "Garnet NIST CSF", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
        { label: "Garnet PCI DSS", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
        { label: "Garnet SOC2 Type2", description: "", href: "#", iconName: "GarnetIcon", megaMenuTitle: "Compliances" },
      ],
    };

    const insertIndex = processedLinks.findIndex(link =>
      ["industries", "products"].includes(link.label.toLowerCase())
    );
    if (insertIndex !== -1) {
      processedLinks = [
        ...processedLinks.slice(0, insertIndex + 1),
        compliancesLink,
        ...processedLinks.slice(insertIndex + 1)
      ];
    } else {
      processedLinks.push(compliancesLink);
    }
  }

  const links = processedLinks;

  const logoSrc = logoUrl ?? "";

  const isActive = (link: NavLink) => {
    if (link.children) {
      return link.children.some((child) => {
        if (child.href === "/coming-soon") return false;
        return child.href !== "/" && pathname.startsWith(child.href);
      });
    }
    if (link.href && link.href !== "#") {
      if (link.href === "/") return pathname === "/";
      if (link.href === "/coming-soon") return false;
      return pathname.startsWith(link.href);
    }
    return false;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 z-50 w-full transition-all duration-300",
      isScrolled ? "bg-[#040404]/80 backdrop-blur-md" : "bg-transparent"
    )}>
      {/* 
        Figma specs: navbar container
        - top: 39px from viewport top
        - left: 31px from viewport left  
        - width: 1657px
        - height: 53.684px
        - justify-content: space-between
        
        We use responsive padding to approximate this:
        At 1728px viewport: 31px left + 1657px navbar + ~40px right = 1728px
      */}
      <nav
        className={cn(
          "flex items-center justify-between transition-all duration-300 w-full",
          /* Mobile: compact padding */
          "px-4 h-[60px] mt-[20px]",
          /* Small screens */
          "sm:px-6 sm:mt-[24px]",
          /* Medium screens */
          "md:px-8 md:mt-[30px]",
          /* Large screens: approaching Figma spec */
          "lg:mt-[35px] lg:px-[31px]",
          /* XL+: exact Figma spec — 31px left, ~40px right to get 1657px content width */
          "xl:mt-[39px] xl:px-[clamp(31px,1.79vw,40px)]"
        )}
        style={{ height: "clamp(48px, 3.1vw, 54px)" }}
      >
        {/* Logo Section — Figma: 150 x 53.68px */}
        <div className="flex items-center flex-shrink-0 h-full">
          <Link href="/" className="flex-shrink-0 flex items-center justify-center h-full">
            {logoSrc && (
              <Image
                src={logoSrc}
                alt={logoAlt}
                width={150}
                height={54}
                priority
                unoptimized={!!logoUrl} // CMS URLs are external
                className="h-auto object-contain -translate-y-[2px]
                  w-[110px]
                  sm:w-[120px]
                  md:w-[130px]
                  lg:w-[140px]
                  xl:w-[150px]"
                style={{ maxHeight: "53.68px" }}
              />
            )}
          </Link>
        </div>

        {/* Desktop Navigation Section */}
        {/*
          Figma menu item typography:
          - font-family: Helvetica Neue (already set globally)
          - font-weight: 400 (Regular)
          - font-size: 16px
          - line-height: 100%
          - letter-spacing: -5% (-0.05em)
          - text-transform: capitalize
          - vertical-align: middle
        */}
        <div className="hidden min-[1436px]:flex items-center min-w-0 flex-1 ml-[clamp(16px,1.5vw,32px)]">
          <NavigationMenu className="w-auto">
            <NavigationMenuList className="gap-x-0">
              {links.map((link) => (
                <NavigationMenuItem key={link.label} className="flex-shrink-0 relative">
                  {link.children ? (
                    <>
                      <NavigationMenuTrigger
                        className={cn(
                          "bg-transparent transition-colors whitespace-nowrap capitalize font-helvetica",
                          "px-[clamp(6px,0.52vw,10px)] py-2 h-auto",
                          "text-[16px] font-normal leading-[1] tracking-[-0.05em] align-middle",
                          isActive(link)
                            ? "text-white"
                            : "text-white hover:bg-white/5 data-[state=open]:bg-white/5"
                        )}
                      >
                        <span className="relative inline-block">
                          {link.label}
                          {isActive(link) && (
                            <motion.span
                              className="absolute -bottom-2 left-1/2 h-[2px] bg-[#FB2A26] rounded-full"
                              initial={{ width: 0, x: "-50%" }}
                              animate={{ width: "100%", x: "-50%" }}
                              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                            />
                          )}
                        </span>
                      </NavigationMenuTrigger>
                      {link.isMegaMenu ? (
                        <NavigationMenuContent className="absolute top-full left-1/2 -translate-x-1/2 pt-2 bg-transparent border-none shadow-none backdrop-blur-none">
                          <div className="relative bg-white rounded-[16px] shadow-2xl border border-black/5 p-10 w-[752px] min-h-[150px] flex flex-col animate-in fade-in slide-in-from-top-2 duration-200">
                            {/* Top arrow indicator */}
                            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 rounded-sm shadow-[-4px_-4px_4px_-4px_rgba(0,0,0,0.1)] border-l border-t border-black/5" />

                            <div className="relative z-10">
                              <h3 className="text-[12px] font-medium text-gray-400 mb-6 uppercase tracking-[0.5px] leading-[1.5]">{link.megaMenuTitle || link.label}</h3>
                              <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                                {link.children.map((child) => {
                                  const IconComponent = resolveIcon(child.iconName);
                                  return (
                                    <NavigationMenuLink asChild key={child.label}>
                                      <Link
                                        href={child.href}
                                        className={cn(
                                          "group flex items-start gap-4 p-2 -m-2 rounded-xl transition-colors duration-200",
                                          pathname.startsWith(child.href) && child.href !== "/coming-soon" ? "bg-gray-50" : "hover:bg-gray-50"
                                        )}
                                      >
                                        <div className="flex-shrink-0 mt-0.5">
                                          <IconComponent className="w-6 h-6 text-[#ED1B24]" />
                                        </div>
                                        <div className="flex flex-col gap-0.5 whitespace-normal">
                                          <span className={cn(
                                            "text-[16px] transition-colors tracking-normal leading-[1.5]",
                                            pathname.startsWith(child.href) && child.href !== "/coming-soon" ? "font-medium text-[#ED1B24]" : "font-medium text-[#040404]"
                                          )}>
                                            {child.label}
                                          </span>
                                          <span className="text-[14px] text-gray-500 font-medium leading-[1.5] tracking-normal">
                                            {child.description}
                                          </span>
                                        </div>
                                      </Link>
                                    </NavigationMenuLink>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </NavigationMenuContent>
                      ) : (
                        <NavigationMenuContent className="absolute top-full left-1.5 xl:left-3 mt-2 min-w-[220px]">
                          <ul className="flex flex-col w-[220px] gap-1 p-3">
                            {link.children.map((child) => (
                              <li key={child.label}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    href={child.href}
                                    className={cn(
                                      "group/item block select-none rounded-lg p-3 leading-none no-underline outline-none transition-all relative overflow-hidden",
                                      "text-[13px] font-light tracking-wide",
                                      pathname.startsWith(child.href) && child.href !== "/coming-soon" ? "text-white bg-white/10" : "text-white/70 hover:text-white"
                                    )}
                                  >
                                    <motion.div
                                      className="absolute inset-0 bg-white/5 opacity-0 group-hover/item:opacity-100 transition-opacity"
                                      initial={false}
                                      whileHover={{ x: 0 }}
                                    />
                                    <div className="relative flex items-center justify-between">
                                      <motion.span
                                        className="block"
                                        whileHover={{ x: 4 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                      >
                                        {child.label}
                                      </motion.span>
                                      <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-300 text-white/50" />
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      )}
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link
                        href={link.href}
                        className={cn(
                          "inline-flex items-center justify-center rounded-md bg-transparent transition-colors whitespace-nowrap capitalize font-helvetica",
                          "px-[clamp(6px,0.52vw,10px)] py-2 h-auto",
                          "text-[16px] font-normal leading-[1] tracking-[-0.05em] align-middle",
                          isActive(link)
                            ? "text-white"
                            : "text-white hover:bg-white/5"
                        )}
                      >
                        <span className="relative inline-block">
                          {link.label}
                          {isActive(link) && (
                            <motion.span
                              className="absolute -bottom-2 left-1/2 h-[2px] bg-[#FB2A26] rounded-full"
                              initial={{ width: 0, x: "-50%" }}
                              animate={{ width: "100%", x: "-50%" }}
                              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                            />
                          )}
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Desktop Actions Section — Figma: rounded container with Contact Us + Request Demo */}
        <div className="hidden min-[1436px]:flex items-center flex-shrink-0 ml-2 lg:ml-6">
          <div
            className="flex items-center h-[39px] rounded-[8px] bg-[#040404]/20 overflow-hidden backdrop-blur-sm"
          >
            <Button
              variant="ghost"
              className="text-white hover:bg-white/5 h-full rounded-none capitalize"
              style={{
                width: "114px",
                padding: "10px 20px",
                gap: "10px",
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "-0.05em",
                verticalAlign: "middle"
              }}
              asChild
            >
              <Link href="/contact-us">Contact Us</Link>
            </Button>

            <Button
              variant="secondary"
              className="bg-[#FAFAFA] hover:bg-white text-[#040404] h-full flex items-center rounded-none border-none group capitalize"
              style={{
                width: "164px",
                padding: "10px 20px",
                gap: "10px",
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "100%",
                letterSpacing: "-0.05em",
                verticalAlign: "middle"
              }}
              asChild
            >
              <Link href="/request-demo">
                <span className="flex items-center justify-center w-4 h-4 rounded-sm bg-[#ED1B24] group-hover:scale-110 transition-transform flex-shrink-0">
                  <Plus className="w-3 h-3 text-white stroke-[3px]" />
                </span>
                Request Demo
              </Link>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Section (Sheet) */}
        <div className="min-[1436px]:hidden flex items-center gap-2 sm:gap-4">
          {/* Mobile Request Demo Button */}
          <Button
            variant="secondary"
            className="h-9 bg-[#FAFAFA] text-[#040404] text-[16px] px-2 sm:px-4 flex items-center gap-2 rounded-[6px]"
            asChild
          >
            <Link href="/request-demo">
              <div className="flex items-center justify-center w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm bg-[#ED1B24]">
                <Plus className="w-2 sm:w-2.5 h-2 sm:h-2.5 text-white stroke-[3px]" />
              </div>
              <span className="hidden xs:inline">Request Demo</span>
              <span className="xs:hidden">Demo</span>
            </Link>
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 flex-shrink-0 w-9 h-9">
                <motion.div
                  animate={isOpen ? { rotate: 90, scale: 0.8 } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.div>
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] bg-[#040404] border-white/10 p-0 flex flex-col"
            >
              <motion.div
                className="flex flex-col h-full"
                initial="hidden"
                animate={isOpen ? "show" : "hidden"}
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.08,
                      delayChildren: 0.1
                    }
                  }
                }}
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: -10 },
                    show: { opacity: 1, y: 0 }
                  }}
                  className="p-6 border-b border-white/10"
                >
                  <SheetHeader className="p-0">
                    <SheetTitle className="text-left">
                      {logoSrc && (
                        <Image
                          src={logoSrc}
                          alt={logoAlt}
                          width={100}
                          height={40}
                          unoptimized={!!logoUrl}
                          className="h-auto w-[100px] object-contain"
                        />
                      )}
                    </SheetTitle>
                  </SheetHeader>
                </motion.div>

                <div className="flex-1 overflow-y-auto py-6 px-6">
                  <motion.nav
                    className="flex flex-col gap-y-4"
                    variants={{
                      hidden: { opacity: 0 },
                      show: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.05
                        }
                      }
                    }}
                  >
                    {links.map((link) => (
                      <motion.div
                        key={link.label}
                        variants={{
                          hidden: { opacity: 0, x: 20 },
                          show: { opacity: 1, x: 0 }
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                      >
                        <MobileNavItem link={link} setIsOpen={setIsOpen} />
                      </motion.div>
                    ))}
                  </motion.nav>
                </div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 }
                  }}
                  className="p-6 border-t border-white/10 bg-white/5 space-y-4"
                >
                  <Button
                    variant="outline"
                    className="w-full justify-center border-white/20 text-white hover:bg-white/10 text-[16px]"
                    asChild
                  >
                    <Link href="/contact-us" onClick={() => setIsOpen(false)}>Contact Us</Link>
                  </Button>
                  <Button
                    className="w-full justify-center bg-[#FAFAFA] text-[#040404] hover:bg-white flex gap-2 text-[16px]"
                    asChild
                  >
                    <Link href="/request-demo" onClick={() => setIsOpen(false)}>
                      <div className="flex items-center justify-center w-4 h-4 rounded-sm bg-[#ED1B24]">
                        <Plus className="w-3 h-3 text-white stroke-[3px]" />
                      </div>
                      Request Demo
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
});

Header.displayName = "Header";
export default Header;