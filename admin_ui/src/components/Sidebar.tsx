'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import {
  LayoutDashboard,
  Globe,
  Users,
  Menu,
  FileText,
  Image,
  Search,
  Settings,
  Mail,
  PenTool,
  Calendar,
  FormInput,
  MessageSquare,
  Newspaper,
  Briefcase,
  DollarSign,
  Cookie,
  Star,
  ChevronDown,
  ChevronRight,
  LogOut,
  User,
  BarChart3,
  Map,
  Link2,
  Code,
  Palette,
  UserCog,
  Phone,
  Share2,
  Package,
  Layers,
  ListChecks,
  Layout,
  PanelBottom,
} from 'lucide-react';

interface NavItem {
  label: string;
  href?: string;
  icon: React.ReactNode;
  children?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/', icon: <LayoutDashboard size={18} /> },
  { label: 'Portfolio', href: '/portfolios', icon: <Image size={18} /> },
  { label: 'Websites', href: '/websites', icon: <Globe size={18} /> },
  { label: 'Admin Menu', href: '/admin-menus', icon: <Menu size={18} /> },
  { label: 'Users', href: '/users', icon: <Users size={18} /> },
  { label: 'Header', href: '/header-templates', icon: <Layout size={18} /> },
  { label: 'Page', href: '/pages', icon: <FileText size={18} /> },
  { label: 'Footer', href: '/footer-templates', icon: <PanelBottom size={18} /> },
  {
    label: 'SEO',
    icon: <Search size={18} />,
    children: [
      { label: 'SEO Analytics', href: '/seo-analytics' },
      { label: 'Sitemap', href: '/sitemap' },
      { label: 'URL Rewrite', href: '/url-rewrites' },
      { label: 'Custom', href: '/seo-custom' },
    ],
  },
  {
    label: 'Settings',
    icon: <Settings size={18} />,
    children: [
      { label: 'Colors', href: '/colors' },
      { label: 'User Role', href: '/user-roles' },
      { label: 'Contact Info', href: '/contact-information' },
      { label: 'Social Media', href: '/social-media' },
    ],
  },
  { label: 'Contact Us', href: '/contact-us', icon: <Mail size={18} /> },
  { label: 'Blog', href: '/blogs', icon: <PenTool size={18} /> },
  { label: 'Events', href: '/events', icon: <Calendar size={18} /> },
  { label: 'Dynamic Form', href: '/dynamic-forms', icon: <FormInput size={18} /> },
  { label: 'Testimonial', href: '/testimonials', icon: <MessageSquare size={18} /> },
  { label: 'Newsletter', href: '/newsletters', icon: <Newspaper size={18} /> },
  { label: 'Career Job', href: '/career-jobs', icon: <Briefcase size={18} /> },
  {
    label: 'Pricing',
    icon: <DollarSign size={18} />,
    children: [
      { label: 'Package', href: '/pricing-packages' },
      { label: 'Sub Group', href: '/pricing-sub-groups' },
      { label: 'Feature', href: '/pricing-features' },
    ],
  },
  { label: 'Cookies Settings', href: '/cookies-settings', icon: <Cookie size={18} /> },
  { label: 'Review', href: '/reviews', icon: <Star size={18} /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (label: string) => {
    setExpanded((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-60 bg-[#2c3e50] text-white flex flex-col min-h-screen">
      <div className="px-4 py-4 border-b border-[#3d566e]">
        <h1 className="text-xl font-bold tracking-wide">zmartCMS</h1>
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map((item) => (
          <div key={item.label}>
            {item.children ? (
              <>
                <button
                  onClick={() => toggleExpand(item.label)}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-[#34495e] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    {item.icon}
                    {item.label}
                  </span>
                  {expanded[item.label] ? (
                    <ChevronDown size={14} />
                  ) : (
                    <ChevronRight size={14} />
                  )}
                </button>
                {expanded[item.label] && (
                  <div className="bg-[#243342]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block pl-12 pr-4 py-2 text-sm hover:bg-[#34495e] transition-colors ${
                          isActive(child.href)
                            ? 'bg-[#1abc9c] text-white'
                            : ''
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link
                href={item.href!}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-[#34495e] transition-colors ${
                  isActive(item.href!)
                    ? 'bg-[#1abc9c] text-white'
                    : ''
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            )}
          </div>
        ))}
      </nav>

      <div className="border-t border-[#3d566e] p-2">
        <Link
          href="/profile"
          className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-[#34495e] transition-colors rounded"
        >
          <User size={18} />
          {user?.firstName || 'Profile'}
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-[#c0392b] transition-colors rounded"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
