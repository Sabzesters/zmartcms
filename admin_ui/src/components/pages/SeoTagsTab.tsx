'use client';
import { useEffect, useState } from 'react';
import { fetchSeoByPage } from '@/lib/services/pageService';

interface SeoTagsTabProps {
  pageId: number;
}

interface TagCounts {
  h1Tags: number;
  h2Tags: number;
  h3Tags: number;
  titleTags: number;
  backlinkCount: number;
  descriptionTags: number;
  h1Status: string;
  relPresent: string;
  h2Status: string;
  h3Status: string;
  titleStatus: string;
  presentOnce: string;
  backlinkStatus: string;
  mediaTitleAria: string;
  descriptionStatus: string;
  keywordStatus: string;
}

const defaultTags: TagCounts = {
  h1Tags: 0,
  h2Tags: 0,
  h3Tags: 0,
  titleTags: 0,
  backlinkCount: 0,
  descriptionTags: 0,
  h1Status: '',
  relPresent: '',
  h2Status: '',
  h3Status: '',
  titleStatus: '',
  presentOnce: '',
  backlinkStatus: '',
  mediaTitleAria: '',
  descriptionStatus: '',
  keywordStatus: '',
};

export default function SeoTagsTab({ pageId }: SeoTagsTabProps) {
  const [tags, setTags] = useState<TagCounts>(defaultTags);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTags();
  }, [pageId]);

  const loadTags = async () => {
    setLoading(true);
    try {
      const seo = await fetchSeoByPage(pageId);
      if (seo?.socialMetaMisc) {
        try {
          const parsed = JSON.parse(seo.socialMetaMisc);
          if (parsed.seoTags) {
            setTags({ ...defaultTags, ...parsed.seoTags });
          }
        } catch {
          // Not JSON, that's fine
        }
      }
    } catch {
      // No data yet
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-500">Loading...</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-6">General</h2>

      {/* Tag Counts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mb-8">
        {[
          { label: 'Number of h1 tags', value: tags.h1Tags },
          { label: 'Number of h2 tags', value: tags.h2Tags },
          { label: 'Number of h3 tags', value: tags.h3Tags },
          { label: 'Number of title tags', value: tags.titleTags },
          { label: 'backlink count', value: tags.backlinkCount },
          { label: 'Number of description tags', value: tags.descriptionTags },
        ].map((item) => (
          <div key={item.label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {item.label}
            </label>
            <input
              type="number"
              value={item.value}
              readOnly
              className="w-full px-3 py-2 border rounded-lg bg-gray-50 text-sm"
            />
          </div>
        ))}
      </div>

      {/* Status Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
        {[
          { label: 'title', value: '' },
          { label: 'h1_status', value: tags.h1Status },
          { label: 'rel_present', value: tags.relPresent },
          { label: 'h2_status', value: tags.h2Status },
          { label: 'h3_status', value: tags.h3Status },
          { label: 'title_status', value: tags.titleStatus },
          { label: 'present_once', value: tags.presentOnce },
          { label: 'backlink_status', value: tags.backlinkStatus },
          { label: 'media_title_aria', value: tags.mediaTitleAria },
          { label: 'description_status', value: tags.descriptionStatus },
          { label: 'keyword_status', value: tags.keywordStatus },
          { label: 'present_once', value: tags.presentOnce },
        ].map((item, idx) => (
          <div key={idx}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {item.label}
            </label>
            <input
              type="text"
              value={item.value}
              readOnly
              className="w-full px-3 py-2 border rounded-lg bg-gray-50 text-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
