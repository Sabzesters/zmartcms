'use client';
import Link from 'next/link';

const dashboardModules = [
  { name: 'Websites', href: '/websites' },
  { name: 'Users', href: '/users' },
  { name: 'User Roles', href: '/user-roles' },
  { name: 'Admin Menus', href: '/admin-menus' },
  { name: 'Pages', href: '/pages' },
  { name: 'Header Templates', href: '/header-templates' },
  { name: 'Footer Templates', href: '/footer-templates' },
  { name: 'Blogs', href: '/blogs' },
  { name: 'Blog Categories', href: '/blog-categories' },
  { name: 'Events', href: '/events' },
  { name: 'Event Categories', href: '/event-categories' },
  { name: 'Portfolios', href: '/portfolios' },
  { name: 'Portfolio Categories', href: '/portfolio-categories' },
  { name: 'Portfolio Services', href: '/portfolio-services' },
  { name: 'Portfolio Clients', href: '/portfolio-clients' },
  { name: 'Why Choose Us', href: '/portfolio-why-choose-us' },
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Newsletters', href: '/newsletters' },
  { name: 'Contact Us', href: '/contact-us' },
  { name: 'Dynamic Forms', href: '/dynamic-forms' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Career Jobs', href: '/career-jobs' },
  { name: 'Job Categories', href: '/job-categories' },
  { name: 'Employment Types', href: '/employment-types' },
  { name: 'Job Roles', href: '/job-roles' },
  { name: 'Companies', href: '/companies' },
  { name: 'Contracts', href: '/contracts' },
  { name: 'Skills', href: '/skills' },
  { name: 'Degree Requirements', href: '/degree-requirements' },
  { name: 'Certification Requirements', href: '/certification-requirements' },
  { name: 'Job Statuses', href: '/job-statuses' },
  { name: 'Priorities', href: '/priorities' },
  { name: 'Industries', href: '/industries' },
  { name: 'Countries', href: '/countries' },
  { name: 'Pricing Packages', href: '/pricing-packages' },
  { name: 'Pricing Sub Groups', href: '/pricing-sub-groups' },
  { name: 'Pricing Features', href: '/pricing-features' },
  { name: 'Colors', href: '/colors' },
  { name: 'Fonts', href: '/fonts' },
  { name: 'Social Media', href: '/social-media' },
  { name: 'Contact Information', href: '/contact-information' },
  { name: 'Cookies Settings', href: '/cookies-settings' },
  { name: 'SEO Analytics', href: '/seo-analytics' },
  { name: 'URL Rewrites', href: '/url-rewrites' },
  { name: 'Registrations', href: '/registrations' },
  { name: 'Intake Scheduling', href: '/intake-scheduling' },
];

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-gray-600 w-12">
                #
              </th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">
                Module
              </th>
              <th className="text-left px-4 py-3 font-semibold text-gray-600">
                Link
              </th>
            </tr>
          </thead>
          <tbody>
            {dashboardModules.map((mod, index) => (
              <tr
                key={mod.href}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                <td className="px-4 py-3 font-medium text-gray-800">
                  {mod.name}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={mod.href}
                    className="text-blue-600 hover:text-blue-800 hover:underline"
                  >
                    Manage {mod.name}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
