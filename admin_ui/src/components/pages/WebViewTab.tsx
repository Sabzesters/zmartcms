'use client';
import type { Page } from '@/lib/types/page';

interface WebViewTabProps {
  page: Page;
}

export default function WebViewTab({ page }: WebViewTabProps) {
  const websiteUrl = page.website?.websiteUrl || '';
  const pageUrl = page.pageUrl || '';

  const previewUrl = websiteUrl
    ? `${websiteUrl.replace(/\/$/, '')}/${pageUrl}`
    : '';

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Web View</h2>

      {previewUrl ? (
        <div className="border rounded-lg overflow-hidden">
          <div className="bg-gray-100 px-4 py-2 text-xs text-gray-600 border-b">
            {previewUrl}
          </div>
          <iframe
            src={previewUrl}
            className="w-full"
            style={{ height: '600px' }}
            title="Web Preview"
          />
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg mb-2">No website URL configured</p>
          <p className="text-sm">
            Assign a website to this page to preview it here.
          </p>
        </div>
      )}
    </div>
  );
}
