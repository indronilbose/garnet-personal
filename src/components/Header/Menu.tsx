"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { memo, useCallback, useEffect, useState } from "react";
import { BsChevronDown } from "react-icons/bs";

type Props = {
  setShowSubMenu: any;
};

const data = [
  { id: 5, name: "Home", subMenu: false, path: "/" },
  { id: 6, name: "About Us", subMenu: false, path: "/about-us" },
  { id: 1, name: "Services", subMenu: true, path: "/services" },
  { id: 2, name: "Products", subMenu: true, path: "/products" },
  { id: 10, name: "Compliances", subMenu: true, path: "#" },
  // { id: 3, name: "Solution", subMenu: true, path: "" },
  // { id: 3, name: "Resource", subMenu: true, path: "" },
  { id: 4, name: "Company", subMenu: true, path: "/company/contact-us" },
  { id: 7, name: "Partner", subMenu: false, path: "/partner" },
  { id: 8, name: "blogs", subMenu: false, path: "/blogs" },
  { id: 9, name: "Careers", subMenu: false, path: "/career" },
];

const subMenuData = [
  {
    id: 1,
    name: "Software Development Services",
    ref: "Services",
    path: "/services/software-developement",
  },
  { id: 3, name: "UI/UX", ref: "Services", path: "/services/ui-ux" },
  {
    id: 4,
    name: "AI & ML Solutions",
    ref: "Services",
    path: "/services/ai-ml",
  },
  {
    id: 43,
    name: "No-Code Low-Code",
    ref: "Services",
    path: "/services/lowcode-nocode",
  },
  {
    id: 27,
    name: "Staff Augmentation",
    ref: "Services",
    path: "/services/staff-augmentation-services",
  },

  {
    id: 5,
    name: "Digital Transformation",
    ref: "Services",
    path: "/services/digital-transformation",
  },
  {
    id: 13,
    name: "Software Maintenance and Support",
    ref: "Services",
    path: "/services/software-maintenance",
  },
  {
    id: 15,
    name: "Digital Marketing",
    ref: "Services",
    path: "/services/digital-marketing",
  },
  {
    id: 16,
    name: "Blockchain Development",
    ref: "Services",
    path: "/services/blockchain-development",
  },
  // { id: 6, name: "Web and Mobile App Development", ref: "Services" , path:"/"},
  // ========================================================
  {
    id: 8,
    name: "ERP Solution",
    ref: "Products",
    path: "/products/erp-solutions",
  },
  {
    id: 9,
    name: "HRMS Solution",
    ref: "Products",
    path: "/products/hrms-solutions",
  },
  {
    id: 10,
    name: "Healthcare Management System",
    ref: "Products",
    path: "/products/healthcare-management",
  },
  {
    id: 11,
    name: "Distribution Management Solution",
    ref: "Products",
    path: "/products/distribution-management",
  },
  {
    id: 12,
    name: "Real Estate Management",
    ref: "Products",
    path: "/products/real-estate-management",
  },
  {
    id: 13,
    name: "AI & Data Analyst",
    ref: "Products",
    path: "/products/ai-data-analyst",
  },

  // =============================================================

  // {
  //   id: 13,
  //   name: "Software Maintenance and Support",
  //   ref: "Solution",
  //   path: "/solution/software-maintenance",
  // },
  // {
  //   id: 14,
  //   name: "Web and Mobile App Development",
  //   ref: "Solution",
  //   path: "/",
  // },
  // {
  //   id: 15,
  //   name: "Digital Marketing",
  //   ref: "Solution",
  //   path: "/solution/digital-marketing",
  // },

  { id: 31, name: "Blogs", ref: "Resource", path: "/" },
  { id: 19, name: "Case studies", ref: "Resource", path: "/" },
  { id: 21, name: "ebook and white paper", ref: "Resource", path: "/" },

  // { id: 17, name: "About us", ref: "Company", path: "/company/about-us" },
  { id: 18, name: "Contact us", ref: "Company", path: "/company/contact-us" },
  // { id: 18, name: "Team", ref: "Company", path: "/" },
  { id: 41, name: "Careers", ref: "Company", path: "/career" },

  // =============================================================
  { id: 101, name: "Garnet DORA", ref: "Compliances", path: "#" },
  { id: 102, name: "Garnet DPDP", ref: "Compliances", path: "#" },
  { id: 103, name: "Garnet Essential Eight", ref: "Compliances", path: "#" },
  { id: 104, name: "Garnet GDPR", ref: "Compliances", path: "#" },
  { id: 105, name: "Garnet ISO27001", ref: "Compliances", path: "#" },
  { id: 106, name: "Garnet ISO27018", ref: "Compliances", path: "#" },
  { id: 107, name: "Garnet NIST CSF", ref: "Compliances", path: "#" },
  { id: 108, name: "Garnet PCI DSS", ref: "Compliances", path: "#" },
  { id: 109, name: "Garnet SOC2 Type2", ref: "Compliances", path: "#" },
];

const Menu = memo(({ setShowSubMenu }: Props) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [currentPath, setCurrentPath] = useState<string | null>(null);
  const pathName = usePathname();

  useEffect(() => {
    if (pathName) {
      const normalizedPath = pathName.replace(/\/$/, "");
      setCurrentPath(normalizedPath === "" ? "/" : normalizedPath);
    }
  }, [pathName]);

  const handleMouseEnter = useCallback((menuName: string) => {
    setActiveMenu(menuName);
    setShowSubMenu(true);
  }, [setShowSubMenu]);

  const handleMouseLeave = useCallback(() => {
    setActiveMenu(null);
    setShowSubMenu(false);
  }, [setShowSubMenu]);

  const isParentMenuActive = useCallback(
    (parentMenuName: string) => {
      return subMenuData.some(
        (subitem) => subitem.ref === parentMenuName && subitem.path === currentPath
      );
    },
    [currentPath]
  );

  return (
    <ul
      className={[
        "hidden md:hidden xl:flex items-center gap-[53px] text-paragraph/85",
        "text-[16px] leading-[1] tracking-[-0.05em] uppercase",
        "font-normal [font-family:Satoshi_Variable,Poppins,ui-sans-serif,system-ui,sans-serif]",
      ].join(" ")}
    >
      {data.map((item) => (
        <React.Fragment key={item.id}>
          {!!item?.subMenu ? (
            <li
              className={`cursor-pointer flex items-center gap-2 relative group ${currentPath === item.path || isParentMenuActive(item.name)
                ? "text-white font-bold"
                : "hover:text-white font-normal"
                }`}
              onMouseEnter={() => handleMouseEnter(item.name)}
              onMouseLeave={handleMouseLeave}
            >
              <Link href={item.path}>{item.name}</Link>
              <BsChevronDown
                aria-hidden="true"
                className={`transform transition-transform duration-300 ${activeMenu === item.name ? "rotate-180" : ""
                  }`}
              />
              <div
                className={`absolute left-0 top-full pt-5 transition-opacity duration-300 ${activeMenu === item.name ? "opacity-100 visible" : "opacity-0 invisible"
                  }`}
              >
                <ul className="bg-thirdbg min-w-[280px] text-paragraph/60 shadow-lg rounded-md mt-2 px-4 py-2">
                  {subMenuData
                    .filter((subitem) => subitem.ref === item.name)
                    .map((subitem) => (
                      <Link
                        key={subitem.id}
                        href={subitem.path}
                        onClick={() => setShowSubMenu(false)}
                      >
                        <li
                          className={`py-2 text-sm hover:text-white ${currentPath === subitem.path ? "text-white font-bold" : "text-paragraph/70 font-normal"
                            }`}
                        >
                          {subitem.name}
                        </li>
                      </Link>
                    ))}
                </ul>
              </div>
            </li>
          ) : (
            <li
              className={`cursor-pointer ${currentPath === item.path ? "text-white font-bold" : "hover:text-white font-normal"
                }`}
            >
              <Link href={item?.path}>{item.name}</Link>
            </li>
          )}
        </React.Fragment>
      ))}
    </ul>
  );
});

Menu.displayName = "Menu";

export default Menu;
