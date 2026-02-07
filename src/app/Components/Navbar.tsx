"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { SITE_IDENTITY } from "@/site-identity";
import { useContactInfo } from "@/hooks/useContactInfo";
import { useFormModal } from "@/context/FormModalContext";
import { useDropdownData } from "@/hooks/useDropdownData";
import { useCountryColleges } from "@/hooks/useCountryColleges";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(
    null
  );
  const [expandedMobileCountry, setExpandedMobileCountry] = useState<
    string | null
  >(null);

  const pathname = usePathname();
  const { emails, phones, address } = useContactInfo();
  const { openModal } = useFormModal();
  const { colleges, exams, countries, loading, error } = useDropdownData();

  const {
    data: countryColleges = [],
    isLoading: loadingColleges,
    error: countryCollegesError,
  } = useCountryColleges(hoveredCountry);

  const {
    data: mobileCountryColleges = [],
    isLoading: mobileLoadingColleges,
    error: mobileCountryCollegesError,
  } = useCountryColleges(expandedMobileCountry);

  useEffect(() => {
    if (hoveredItem === "Countries" && !hoveredCountry) {
      setHoveredCountry("germany");
    }
  }, [hoveredItem]);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Colleges", href: "/colleges", hasDropdown: true },
    { name: "Exams", href: "/exams", hasDropdown: true },
    { name: "Countries", href: "/countries", hasDropdown: true },
    { name: "Blog", href: "/blogs" },
    { name: "Services", href: "/service" },
    { name: "About", href: "/about" },
  ];

  const dropdownContent = {
    Colleges: colleges.map((c) => ({
      title: c.name,
      href: `/colleges/${c.slug}`,
    })),
    Exams: exams.map((e) => ({
      title: e.short_name,
      href: `/exams/${e.slug}`,
    })),
    Countries: countries.map((c) => ({
      title: `Study in ${c.name}`,
      href: `/countries/${c.slug}`,
      flag: c.flag,
      slug: c.slug,
    })),
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-lg">
      {/* TOP CONTACT BAR */}
      <div className="hidden lg:block bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between text-sm text-gray-700">
          <div className="flex gap-6">
            <a href={`tel:${phones.primaryRaw}`} className="flex gap-2">
              <Phone size={14} /> {phones.primary}
            </a>
            <a href={`mailto:${emails.info}`} className="flex gap-2">
              <Mail size={14} /> {emails.info}
            </a>
          </div>
          <div className="flex gap-2">
            <MapPin size={14} /> {address.office}
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          {/* LOGO */}
          <Link href="/">
            <img
              src={SITE_IDENTITY.assets.logo.main}
              alt="Logo"
              className="h-15 w-auto object-contain"
            />
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex gap-6 font-semibold text-gray-700">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => {
                  setHoveredItem(null);
                  setHoveredCountry(null);
                }}
              >
                <Link
                  href={item.href}
                  className={`hover:text-blue-600 transition ${
                    isActive(item.href) ? "text-blue-600" : ""
                  }`}
                >
                  {item.name}
                  {item.hasDropdown && (
                    <ChevronDown size={14} className="inline ml-1" />
                  )}
                </Link>

                {/* DROPDOWN */}
                {item.hasDropdown && hoveredItem === item.name && (
                  <div className="absolute top-full left-0 mt-3 bg-white border border-gray-200 shadow-lg rounded-lg w-64 z-50">
                    {loading ? (
                      <div className="p-4 text-center text-gray-500">
                        Loading...
                      </div>
                    ) : error ? (
                      <div className="p-4 text-red-500 text-center">
                        Failed to load
                      </div>
                    ) : item.name === "Countries" ? (
                      <div className="flex">
                        <div className="w-1/2 border-r">
                          {dropdownContent.Countries.map((c: any) => (
                            <button
                              key={c.slug}
                              onMouseEnter={() =>
                                setHoveredCountry(c.slug)
                              }
                              className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 ${
                                hoveredCountry === c.slug
                                  ? "bg-blue-50 text-blue-600"
                                  : ""
                              }`}
                            >
                              {c.flag} {c.title}
                            </button>
                          ))}
                        </div>

                        <div className="w-1/2">
                          {loadingColleges ? (
                            <div className="p-4 text-sm text-gray-500">
                              Loading...
                            </div>
                          ) : countryCollegesError ? (
                            <div className="p-4 text-sm text-red-500">
                              Error
                            </div>
                          ) : (
                            countryColleges.map((col) => (
                              <Link
                                key={col._id}
                                href={`/colleges/${col.slug}`}
                                className="block px-4 py-2 text-sm hover:bg-blue-50"
                              >
                                {col.name}
                              </Link>
                            ))
                          )}
                        </div>
                      </div>
                    ) : (
                      dropdownContent[item.name as "Colleges" | "Exams"].map(
                        (d: any) => (
                          <Link
                            key={d.title}
                            href={d.href}
                            className="block px-4 py-2 text-sm hover:bg-blue-50"
                          >
                            {d.title}
                          </Link>
                        )
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* DESKTOP BUTTON */}
          <button
            onClick={openModal}
            className="hidden md:block px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
          >
            Book Consultation
          </button>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="p-4 space-y-2">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div key={item.name}>
                  <button
                    onClick={() =>
                      setExpandedMobileItem(
                        expandedMobileItem === item.name ? null : item.name
                      )
                    }
                    className="w-full flex justify-between py-3 font-semibold"
                  >
                    {item.name}
                    <ChevronDown size={16} />
                  </button>
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-3 font-semibold"
                >
                  {item.name}
                </Link>
              )
            )}

            <button
              onClick={() => {
                openModal();
                setIsOpen(false);
              }}
              className="w-full mt-4 py-3 bg-blue-600 text-white rounded-lg font-semibold"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
