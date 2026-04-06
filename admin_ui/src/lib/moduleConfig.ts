export interface ColumnConfig {
  accessor: string;
  header: string;
}

export interface ModuleConfig {
  apiPath: string;
  title: string;
  columns: ColumnConfig[];
}

export const moduleConfigs: Record<string, ModuleConfig> = {
  websites: {
    apiPath: '/websites',
    title: 'Websites',
    columns: [
      { accessor: 'websiteName', header: 'Website Name' },
      { accessor: 'websiteUrl', header: 'Website URL' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  users: {
    apiPath: '/users',
    title: 'Users',
    columns: [
      { accessor: 'username', header: 'Username' },
      { accessor: 'firstName', header: 'First Name' },
      { accessor: 'lastName', header: 'Last Name' },
      { accessor: 'email', header: 'Email' },
      { accessor: 'role', header: 'Role' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'user-roles': {
    apiPath: '/user-roles',
    title: 'User Roles',
    columns: [
      { accessor: 'roleName', header: 'Role Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'admin-menus': {
    apiPath: '/admin-menus',
    title: 'Admin Menus',
    columns: [
      { accessor: 'menuName', header: 'Menu Name' },
      { accessor: 'menuUrl', header: 'Menu URL' },
      { accessor: 'parentMenu', header: 'Parent Menu' },
      { accessor: 'displayOrder', header: 'Display Order' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  pages: {
    apiPath: '/pages',
    title: 'Pages',
    columns: [
      { accessor: 'pageName', header: 'Page Name' },
      { accessor: 'pageUrl', header: 'Page URL' },
      { accessor: 'pageType', header: 'Page Type' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  blogs: {
    apiPath: '/blogs',
    title: 'Blogs',
    columns: [
      { accessor: 'title', header: 'Title' },
      { accessor: 'category', header: 'Category' },
      { accessor: 'author', header: 'Author' },
      { accessor: 'publishDate', header: 'Publish Date' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'blog-categories': {
    apiPath: '/blog-categories',
    title: 'Blog Categories',
    columns: [
      { accessor: 'categoryName', header: 'Category Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  events: {
    apiPath: '/events',
    title: 'Events',
    columns: [
      { accessor: 'title', header: 'Title' },
      { accessor: 'eventDate', header: 'Event Date' },
      { accessor: 'location', header: 'Location' },
      { accessor: 'category', header: 'Category' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'event-categories': {
    apiPath: '/event-categories',
    title: 'Event Categories',
    columns: [
      { accessor: 'categoryName', header: 'Category Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  portfolios: {
    apiPath: '/portfolios',
    title: 'Portfolios',
    columns: [
      { accessor: 'title', header: 'Title' },
      { accessor: 'category', header: 'Category' },
      { accessor: 'client', header: 'Client' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'portfolio-categories': {
    apiPath: '/portfolio-categories',
    title: 'Portfolio Categories',
    columns: [
      { accessor: 'categoryName', header: 'Category Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'portfolio-services': {
    apiPath: '/portfolio-services',
    title: 'Portfolio Services',
    columns: [
      { accessor: 'serviceName', header: 'Service Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'portfolio-clients': {
    apiPath: '/portfolio-clients',
    title: 'Portfolio Clients',
    columns: [
      { accessor: 'clientName', header: 'Client Name' },
      { accessor: 'companyName', header: 'Company' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'portfolio-why-choose-us': {
    apiPath: '/portfolio-why-choose-us',
    title: 'Why Choose Us',
    columns: [
      { accessor: 'title', header: 'Title' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  testimonials: {
    apiPath: '/testimonials',
    title: 'Testimonials',
    columns: [
      { accessor: 'name', header: 'Name' },
      { accessor: 'designation', header: 'Designation' },
      { accessor: 'company', header: 'Company' },
      { accessor: 'rating', header: 'Rating' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  newsletters: {
    apiPath: '/newsletters',
    title: 'Newsletters',
    columns: [
      { accessor: 'email', header: 'Email' },
      { accessor: 'subscribedDate', header: 'Subscribed Date' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'contact-us': {
    apiPath: '/contact-us',
    title: 'Contact Us',
    columns: [
      { accessor: 'name', header: 'Name' },
      { accessor: 'email', header: 'Email' },
      { accessor: 'subject', header: 'Subject' },
      { accessor: 'message', header: 'Message' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'dynamic-forms': {
    apiPath: '/dynamic-forms',
    title: 'Dynamic Forms',
    columns: [
      { accessor: 'formName', header: 'Form Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  reviews: {
    apiPath: '/reviews',
    title: 'Reviews',
    columns: [
      { accessor: 'reviewerName', header: 'Reviewer Name' },
      { accessor: 'rating', header: 'Rating' },
      { accessor: 'comment', header: 'Comment' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'career-jobs': {
    apiPath: '/career-jobs',
    title: 'Career Jobs',
    columns: [
      { accessor: 'jobTitle', header: 'Job Title' },
      { accessor: 'company', header: 'Company' },
      { accessor: 'location', header: 'Location' },
      { accessor: 'jobType', header: 'Job Type' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'job-categories': {
    apiPath: '/job-categories',
    title: 'Job Categories',
    columns: [
      { accessor: 'categoryName', header: 'Category Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'employment-types': {
    apiPath: '/employment-types',
    title: 'Employment Types',
    columns: [
      { accessor: 'typeName', header: 'Type Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'job-roles': {
    apiPath: '/job-roles',
    title: 'Job Roles',
    columns: [
      { accessor: 'roleName', header: 'Role Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  companies: {
    apiPath: '/companies',
    title: 'Companies',
    columns: [
      { accessor: 'companyName', header: 'Company Name' },
      { accessor: 'website', header: 'Website' },
      { accessor: 'industry', header: 'Industry' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  contracts: {
    apiPath: '/contracts',
    title: 'Contracts',
    columns: [
      { accessor: 'contractName', header: 'Contract Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  skills: {
    apiPath: '/skills',
    title: 'Skills',
    columns: [
      { accessor: 'skillName', header: 'Skill Name' },
      { accessor: 'category', header: 'Category' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'degree-requirements': {
    apiPath: '/degree-requirements',
    title: 'Degree Requirements',
    columns: [
      { accessor: 'degreeName', header: 'Degree Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'certification-requirements': {
    apiPath: '/certification-requirements',
    title: 'Certification Requirements',
    columns: [
      { accessor: 'certificationName', header: 'Certification Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'job-statuses': {
    apiPath: '/job-statuses',
    title: 'Job Statuses',
    columns: [
      { accessor: 'statusName', header: 'Status Name' },
      { accessor: 'description', header: 'Description' },
    ],
  },
  priorities: {
    apiPath: '/priorities',
    title: 'Priorities',
    columns: [
      { accessor: 'priorityName', header: 'Priority Name' },
      { accessor: 'level', header: 'Level' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  industries: {
    apiPath: '/industries',
    title: 'Industries',
    columns: [
      { accessor: 'industryName', header: 'Industry Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  countries: {
    apiPath: '/countries',
    title: 'Countries',
    columns: [
      { accessor: 'countryName', header: 'Country Name' },
      { accessor: 'countryCode', header: 'Country Code' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'pricing-packages': {
    apiPath: '/pricing-packages',
    title: 'Pricing Packages',
    columns: [
      { accessor: 'packageName', header: 'Package Name' },
      { accessor: 'price', header: 'Price' },
      { accessor: 'billingCycle', header: 'Billing Cycle' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'pricing-sub-groups': {
    apiPath: '/pricing-sub-groups',
    title: 'Pricing Sub Groups',
    columns: [
      { accessor: 'subGroupName', header: 'Sub Group Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'pricing-features': {
    apiPath: '/pricing-features',
    title: 'Pricing Features',
    columns: [
      { accessor: 'featureName', header: 'Feature Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  colors: {
    apiPath: '/colors',
    title: 'Colors',
    columns: [
      { accessor: 'colorName', header: 'Color Name' },
      { accessor: 'colorCode', header: 'Color Code' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  fonts: {
    apiPath: '/fonts',
    title: 'Fonts',
    columns: [
      { accessor: 'fontName', header: 'Font Name' },
      { accessor: 'fontFamily', header: 'Font Family' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'social-media': {
    apiPath: '/social-media',
    title: 'Social Media',
    columns: [
      { accessor: 'platform', header: 'Platform' },
      { accessor: 'url', header: 'URL' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'contact-information': {
    apiPath: '/contact-information',
    title: 'Contact Information',
    columns: [
      { accessor: 'type', header: 'Type' },
      { accessor: 'value', header: 'Value' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'cookies-settings': {
    apiPath: '/cookies-settings',
    title: 'Cookies Settings',
    columns: [
      { accessor: 'cookieName', header: 'Cookie Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'required', header: 'Required' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'seo-analytics': {
    apiPath: '/seo-analytics',
    title: 'SEO Analytics',
    columns: [
      { accessor: 'pageName', header: 'Page Name' },
      { accessor: 'metaTitle', header: 'Meta Title' },
      { accessor: 'metaDescription', header: 'Meta Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'url-rewrites': {
    apiPath: '/url-rewrites',
    title: 'URL Rewrites',
    columns: [
      { accessor: 'sourceUrl', header: 'Source URL' },
      { accessor: 'targetUrl', header: 'Target URL' },
      { accessor: 'redirectType', header: 'Redirect Type' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  registrations: {
    apiPath: '/registrations',
    title: 'Registrations',
    columns: [
      { accessor: 'name', header: 'Name' },
      { accessor: 'email', header: 'Email' },
      { accessor: 'registrationDate', header: 'Registration Date' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'intake-scheduling': {
    apiPath: '/intake-scheduling',
    title: 'Intake Scheduling',
    columns: [
      { accessor: 'name', header: 'Name' },
      { accessor: 'email', header: 'Email' },
      { accessor: 'scheduledDate', header: 'Scheduled Date' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'header-templates': {
    apiPath: '/header-templates',
    title: 'Header Templates',
    columns: [
      { accessor: 'templateName', header: 'Template Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
  'footer-templates': {
    apiPath: '/footer-templates',
    title: 'Footer Templates',
    columns: [
      { accessor: 'templateName', header: 'Template Name' },
      { accessor: 'description', header: 'Description' },
      { accessor: 'status', header: 'Status' },
    ],
  },
};
