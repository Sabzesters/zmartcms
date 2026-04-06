'use client';
import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { fetchPage, fetchPages } from '@/lib/services/pageService';
import type { Page } from '@/lib/types/page';
import toast from 'react-hot-toast';
import PageDetailTab from '@/components/pages/PageDetailTab';
import SeoTab from '@/components/pages/SeoTab';
import SeoTagsTab from '@/components/pages/SeoTagsTab';
import SeoScreenFormulaTab from '@/components/pages/SeoScreenFormulaTab';
import ComponentsTab from '@/components/pages/ComponentsTab';
import ArrangeComponentsTab from '@/components/pages/ArrangeComponentsTab';
import WebViewTab from '@/components/pages/WebViewTab';
import MobileViewTab from '@/components/pages/MobileViewTab';

type TabKey =
  | 'components'
  | 'page_detail'
  | 'seo'
  | 'seo_screen_formula'
  | 'seo_tags'
  | 'arrange'
  | 'web_view'
  | 'mobile_view';

const TAB_ROW_1: { key: TabKey; label: string }[] = [
  { key: 'page_detail', label: 'Page Detail' },
  { key: 'seo', label: 'SEO' },
  { key: 'seo_screen_formula', label: 'SEO Screen Formula' },
  { key: 'seo_tags', label: 'SEO Tags' },
];

const TAB_ROW_2: { key: TabKey; label: string }[] = [
  { key: 'arrange', label: 'Arrange Components List' },
  { key: 'mobile_view', label: 'Mobile View' },
  { key: 'web_view', label: 'Web View' },
  { key: 'components', label: 'Components' },
];

interface PageDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function PageDetailPage({ params }: PageDetailPageProps) {
  const { id } = use(params);
  const pageId = parseInt(id, 10);
  const router = useRouter();
  const [page, setPage] = useState<Page | null>(null);
  const [allPages, setAllPages] = useState<Page[]>([]);
  const [activeTab, setActiveTab] = useState<TabKey>('components');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [pageId]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [pageData, pagesData] = await Promise.all([
        fetchPage(pageId),
        fetchPages(),
      ]);
      setPage(pageData);
      setAllPages(pagesData || []);
    } catch {
      toast.error('Failed to load page');
    } finally {
      setLoading(false);
    }
  };

  const currentIndex = allPages.findIndex((p) => p.id === pageId);
  const prevPage = currentIndex > 0 ? allPages[currentIndex - 1] : null;
  const nextPage =
    currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null;

  if (loading) {
    return <div className="text-center py-12 text-gray-500">Loading...</div>;
  }

  if (!page) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl text-gray-500">Page not found</h2>
        <button
          onClick={() => router.push('/pages')}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to Pages
        </button>
      </div>
    );
  }

  const tabRowStyle = (key: TabKey, row: 'top' | 'bottom') => {
    const isActive = activeTab === key;
    if (row === 'top') {
      return isActive
        ? 'bg-orange-500 text-white'
        : 'bg-gray-200 text-gray-700 hover:bg-orange-100';
    }
    return isActive
      ? 'bg-green-600 text-white'
      : 'bg-gray-200 text-gray-700 hover:bg-green-100';
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-800">
          {page.pageUrl || 'Page Detail'}
        </h1>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-500">Developer</span>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={() => router.push('/pages')}
          className="px-4 py-1.5 bg-green-600 text-white rounded text-sm hover:bg-green-700"
        >
          Back
        </button>
        {prevPage && (
          <button
            onClick={() => router.push(`/pages/${prevPage.id}`)}
            className="px-4 py-1.5 bg-green-600 text-white rounded text-sm hover:bg-green-700"
          >
            Previous
          </button>
        )}
        {nextPage && (
          <button
            onClick={() => router.push(`/pages/${nextPage.id}`)}
            className="px-4 py-1.5 bg-green-600 text-white rounded text-sm hover:bg-green-700"
          >
            Next
          </button>
        )}
      </div>

      {/* Tab Rows */}
      <div className="flex flex-wrap gap-1 mb-1 justify-end">
        {TAB_ROW_1.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${tabRowStyle(
              tab.key,
              'top'
            )}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1 mb-4 justify-end">
        {TAB_ROW_2.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${tabRowStyle(
              tab.key,
              'bottom'
            )}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow min-h-[500px]">
        {activeTab === 'components' && <ComponentsTab pageId={pageId} />}
        {activeTab === 'page_detail' && (
          <PageDetailTab page={page} onUpdate={loadData} />
        )}
        {activeTab === 'seo' && <SeoTab pageId={pageId} />}
        {activeTab === 'seo_tags' && <SeoTagsTab pageId={pageId} />}
        {activeTab === 'seo_screen_formula' && (
          <SeoScreenFormulaTab pageId={pageId} />
        )}
        {activeTab === 'arrange' && <ArrangeComponentsTab pageId={pageId} />}
        {activeTab === 'web_view' && <WebViewTab page={page} />}
        {activeTab === 'mobile_view' && <MobileViewTab page={page} />}
      </div>
    </div>
  );
}
