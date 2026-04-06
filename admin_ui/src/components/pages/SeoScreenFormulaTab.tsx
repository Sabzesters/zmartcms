'use client';
import { useState } from 'react';

interface SeoScreenFormulaTabProps {
  pageId: number;
}

export default function SeoScreenFormulaTab({}: SeoScreenFormulaTabProps) {
  const [formData, setFormData] = useState({
    mainServices: '',
    secondaryServices: '',
    flexVideo: '',
    requiredVideo: '',
    descriptionCategory: '',
    remarks: '',
    h1: '',
    h2: '',
    h3: '',
    h4: '',
    h5: '',
    h6: '',
    h7: '',
    h8: '',
    h9: '',
    h10: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-6">SEO Screen Formula</h2>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Main Services
          </label>
          <textarea
            value={formData.mainServices}
            onChange={(e) => handleChange('mainServices', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            placeholder="Enter main services..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Secondary Services
          </label>
          <textarea
            value={formData.secondaryServices}
            onChange={(e) => handleChange('secondaryServices', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            placeholder="Enter secondary services..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Flex Video
          </label>
          <textarea
            value={formData.flexVideo}
            onChange={(e) => handleChange('flexVideo', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            placeholder="FlexBill, Sell CMS, automation..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Required Video
          </label>
          <textarea
            value={formData.requiredVideo}
            onChange={(e) => handleChange('requiredVideo', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            placeholder="Enter required videos..."
          />
        </div>
      </div>

      {/* Description Category */}
      <div className="max-w-2xl mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description Category
        </label>
        <select
          value={formData.descriptionCategory}
          onChange={(e) => handleChange('descriptionCategory', e.target.value)}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        >
          <option value="">Select</option>
          <option value="general">General</option>
          <option value="technology">Technology</option>
          <option value="services">Services</option>
          <option value="products">Products</option>
        </select>
      </div>

      {/* Remarks */}
      <div className="max-w-2xl mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Remarks
        </label>
        <textarea
          value={formData.remarks}
          onChange={(e) => handleChange('remarks', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        />
      </div>

      {/* H1-H10 Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
        {Array.from({ length: 10 }, (_, i) => {
          const key = `h${i + 1}` as keyof typeof formData;
          return (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                H{i + 1}
              </label>
              <input
                type="text"
                value={formData[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
