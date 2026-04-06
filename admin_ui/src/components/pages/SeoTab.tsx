'use client';
import { useEffect, useState } from 'react';
import {
  fetchSeoByPage,
  createSeo,
  updateSeo,
} from '@/lib/services/pageService';
import type { PageSeo } from '@/lib/types/page';
import toast from 'react-hot-toast';

interface SeoTabProps {
  pageId: number;
}

const LIMITS = {
  h1: 60,
  h2: 60,
  metaTitle: 600,
  metaDescription: 156,
  metaKeyword: 200,
  targetKeyword: 200,
};

export default function SeoTab({ pageId }: SeoTabProps) {
  const [seo, setSeo] = useState<PageSeo | null>(null);
  const [formData, setFormData] = useState({
    h1: '',
    h2: '',
    metaTitle: '',
    metaDescription: '',
    metaKeyword: '',
    targetKeyword: '',
    socialMetaMisc: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSeo();
  }, [pageId]);

  const loadSeo = async () => {
    setLoading(true);
    try {
      const data = await fetchSeoByPage(pageId);
      setSeo(data);
      if (data) {
        setFormData({
          h1: data.h1 || '',
          h2: data.h2 || '',
          metaTitle: data.metaTitle || '',
          metaDescription: data.metaDescription || '',
          metaKeyword: data.metaKeyword || '',
          targetKeyword: data.targetKeyword || '',
          socialMetaMisc: data.socialMetaMisc || '',
        });
      }
    } catch {
      // No SEO data yet, that's OK
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (seo?.id) {
        await updateSeo(seo.id, { ...formData });
      } else {
        const created = await createSeo({
          page: { id: pageId },
          ...formData,
          status: true,
        });
        setSeo(created);
      }
      toast.success('SEO updated');
    } catch {
      toast.error('Failed to save SEO');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    if (seo) {
      setFormData({
        h1: seo.h1 || '',
        h2: seo.h2 || '',
        metaTitle: seo.metaTitle || '',
        metaDescription: seo.metaDescription || '',
        metaKeyword: seo.metaKeyword || '',
        targetKeyword: seo.targetKeyword || '',
        socialMetaMisc: seo.socialMetaMisc || '',
      });
    } else {
      setFormData({
        h1: '',
        h2: '',
        metaTitle: '',
        metaDescription: '',
        metaKeyword: '',
        targetKeyword: '',
        socialMetaMisc: '',
      });
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-500">Loading SEO data...</div>;
  }

  return (
    <div className="p-6 max-w-3xl">
      <h2 className="text-lg font-semibold mb-6">SEO Settings</h2>

      {/* H1 */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          H1 *
        </label>
        <input
          type="text"
          value={formData.h1}
          onChange={(e) => handleChange('h1', e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          {formData.h1.length} of {LIMITS.h1} Count for H1 Tag
        </p>
      </div>

      {/* H2 */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          H2 *
        </label>
        <input
          type="text"
          value={formData.h2}
          onChange={(e) => handleChange('h2', e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          {formData.h2.length} of {LIMITS.h2} Count for H2 Tag
        </p>
      </div>

      {/* Meta Title */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Meta Title *
        </label>
        <input
          type="text"
          value={formData.metaTitle}
          onChange={(e) => handleChange('metaTitle', e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          {formData.metaTitle.length} of {LIMITS.metaTitle} Count for Meta Title
        </p>
      </div>

      {/* Meta Description */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Meta Description *
        </label>
        <textarea
          value={formData.metaDescription}
          onChange={(e) => handleChange('metaDescription', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          {formData.metaDescription.length} of {LIMITS.metaDescription} count
          for Meta Description
        </p>
      </div>

      {/* Meta Keyword */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Meta Keyword *
        </label>
        <input
          type="text"
          value={formData.metaKeyword}
          onChange={(e) => handleChange('metaKeyword', e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          Characters Left Remaining for Keyword
        </p>
      </div>

      {/* Target Keyword */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Target Keyword *
        </label>
        <input
          type="text"
          value={formData.targetKeyword}
          onChange={(e) => handleChange('targetKeyword', e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">
          Characters Left Remaining for Keyword
        </p>
      </div>

      {/* Social Meta Misc */}
      <div className="mb-5">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Social Meta
        </label>
        <textarea
          value={formData.socialMetaMisc}
          onChange={(e) => handleChange('socialMetaMisc', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-6 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Update'}
        </button>
        <button
          onClick={async () => {
            await handleSave();
          }}
          disabled={saving}
          className="px-6 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50"
        >
          Update & Continue
        </button>
        <button
          onClick={handleReset}
          className="px-6 py-2 bg-gray-700 text-white rounded text-sm hover:bg-gray-800"
        >
          Reset
        </button>
        <button
          onClick={() => window.history.back()}
          className="px-6 py-2 bg-gray-700 text-white rounded text-sm hover:bg-gray-800"
        >
          Back
        </button>
      </div>
    </div>
  );
}
