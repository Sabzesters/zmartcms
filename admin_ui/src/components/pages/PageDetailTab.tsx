'use client';
import { useState } from 'react';
import { updatePage } from '@/lib/services/pageService';
import type { Page } from '@/lib/types/page';
import toast from 'react-hot-toast';

interface PageDetailTabProps {
  page: Page;
  onUpdate: () => void;
}

export default function PageDetailTab({ page, onUpdate }: PageDetailTabProps) {
  const [formData, setFormData] = useState({
    pageUrl: page.pageUrl || '',
    pageStatus: page.pageStatus ?? true,
    sitemapEnabled: page.sitemapEnabled ?? true,
    sortOrder: page.sortOrder ?? 0,
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updatePage(page.id, formData);
      toast.success('Page updated');
      onUpdate();
    } catch {
      toast.error('Failed to update page');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-6">Page Detail</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Page URL *
          </label>
          <input
            type="text"
            value={formData.pageUrl}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, pageUrl: e.target.value }))
            }
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sort Order
          </label>
          <input
            type="number"
            value={formData.sortOrder}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                sortOrder: parseInt(e.target.value) || 0,
              }))
            }
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.pageStatus}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  pageStatus: e.target.checked,
                }))
              }
              className="w-4 h-4 rounded"
            />
            <span className="text-sm font-medium text-gray-700">
              Page Status (Published)
            </span>
          </label>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.sitemapEnabled}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  sitemapEnabled: e.target.checked,
                }))
              }
              className="w-4 h-4 rounded"
            />
            <span className="text-sm font-medium text-gray-700">
              Sitemap Enabled
            </span>
          </label>
        </div>
      </div>

      <div className="mt-8 flex gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700 disabled:opacity-50"
        >
          {saving ? 'Updating...' : 'Update'}
        </button>
        <button
          onClick={() =>
            setFormData({
              pageUrl: page.pageUrl || '',
              pageStatus: page.pageStatus ?? true,
              sitemapEnabled: page.sitemapEnabled ?? true,
              sortOrder: page.sortOrder ?? 0,
            })
          }
          className="px-6 py-2 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
