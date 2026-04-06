'use client';
import { useState } from 'react';
import type { PageComponent } from '@/lib/types/page';
import { COMPONENT_PALETTE } from '@/lib/types/page';
import { uploadFile } from '@/lib/services/pageService';
import toast from 'react-hot-toast';
import { X, Upload, Plus, Trash2, GripVertical } from 'lucide-react';

interface DynamicButton {
  text: string;
  url: string;
  bgColor: string;
  textColor: string;
  borderRadius: string;
  size: 'sm' | 'md' | 'lg';
}

interface ComponentEditModalProps {
  component: PageComponent;
  onSave: (data: Record<string, unknown>) => void;
  onClose: () => void;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8087/api';

const DEFAULT_BUTTON: DynamicButton = {
  text: 'Read More',
  url: '#',
  bgColor: '#22c55e',
  textColor: '#ffffff',
  borderRadius: '4',
  size: 'md',
};

export default function ComponentEditModal({
  component,
  onSave,
  onClose,
}: ComponentEditModalProps) {
  const parsed = (() => {
    try {
      return JSON.parse(component.componentData);
    } catch {
      return {};
    }
  })();

  const [formData, setFormData] = useState({
    title: parsed.title || '',
    subtitle: parsed.subtitle || '',
    description: parsed.description || '',
    imageUrl: parsed.imageUrl || '',
    videoUrl: parsed.videoUrl || '',
    altText: parsed.altText || '',
    // Colors
    backgroundColor: parsed.backgroundColor || '',
    textColor: parsed.textColor || '',
    titleColor: parsed.titleColor || '',
    descriptionColor: parsed.descriptionColor || '',
    overlayColor: parsed.overlayColor || '',
    overlayOpacity: parsed.overlayOpacity || '40',
    borderColor: parsed.borderColor || '',
  });

  const [buttons, setButtons] = useState<DynamicButton[]>(
    Array.isArray(parsed.buttons) ? parsed.buttons : parsed.buttonText
      ? [{ ...DEFAULT_BUTTON, text: parsed.buttonText, url: parsed.buttonUrl || '#', bgColor: parsed.buttonColor || '#22c55e' }]
      : []
  );

  const [uploading, setUploading] = useState(false);
  const [activeSection, setActiveSection] = useState<'content' | 'buttons' | 'colors'>('content');

  const label =
    COMPONENT_PALETTE.find((p) => p.type === component.componentType)?.label ||
    component.componentType.replace(/_/g, ' ');

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be under 10MB');
      return;
    }
    setUploading(true);
    try {
      const filename = await uploadFile(file);
      handleChange('imageUrl', `${API_URL}/uploads/${filename}`);
      toast.success('Image uploaded');
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  // --- Dynamic Buttons ---
  const addButton = () => {
    setButtons((prev) => [...prev, { ...DEFAULT_BUTTON }]);
  };

  const removeButton = (index: number) => {
    setButtons((prev) => prev.filter((_, i) => i !== index));
  };

  const updateButton = (index: number, field: keyof DynamicButton, value: string) => {
    setButtons((prev) =>
      prev.map((btn, i) => (i === index ? { ...btn, [field]: value } : btn))
    );
  };

  const moveButton = (from: number, to: number) => {
    if (to < 0 || to >= buttons.length) return;
    const updated = [...buttons];
    const [item] = updated.splice(from, 1);
    updated.splice(to, 0, item);
    setButtons(updated);
  };

  const handleSave = () => {
    const data: Record<string, unknown> = {};
    Object.entries(formData).forEach(([k, v]) => {
      if (v.trim()) data[k] = v.trim();
    });
    if (buttons.length > 0) {
      data.buttons = buttons;
      // Keep backward compat
      data.buttonText = buttons[0].text;
      data.buttonUrl = buttons[0].url;
      data.buttonColor = buttons[0].bgColor;
    }
    onSave(data);
  };

  const type = component.componentType;
  const showImage = [
    'banner', 'image_card_text', 'circular_image', 'case_studies',
    'video_card', 'video_banner', 'service_technology',
  ].includes(type);
  const showVideo = ['video_card', 'video_banner'].includes(type);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between flex-shrink-0">
          <h2 className="text-lg font-semibold text-gray-800">Edit {label}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
          >
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="px-6 pt-3 flex gap-1 border-b flex-shrink-0">
          {(['content', 'buttons', 'colors'] as const).map((section) => (
            <button
              key={section}
              onClick={() => setActiveSection(section)}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeSection === section
                  ? 'bg-white border border-b-white -mb-px text-blue-700 border-gray-200'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {section === 'content' ? 'Content' : section === 'buttons' ? 'Buttons' : 'Colors'}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* ===== CONTENT SECTION ===== */}
          {activeSection === 'content' && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  placeholder="Enter title..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => handleChange('subtitle', e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  placeholder="Enter subtitle..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  rows={5}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm resize-y"
                  placeholder="Enter description..."
                />
                <p className="text-xs text-gray-400 mt-1">{formData.description.length} characters</p>
              </div>

              {showImage && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                  {formData.imageUrl && (
                    <div className="mb-3 relative inline-block">
                      <img src={formData.imageUrl} alt="Preview" className="w-48 h-28 object-cover rounded-lg border shadow-sm" />
                      <button onClick={() => handleChange('imageUrl', '')} className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600">
                        <X size={12} />
                      </button>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg cursor-pointer hover:bg-blue-100 text-sm font-medium">
                      <Upload size={16} />
                      {uploading ? 'Uploading...' : 'Select Image'}
                      <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} className="hidden" />
                    </label>
                    <span className="text-xs text-gray-400">JPG, PNG. Max 10MB</span>
                  </div>
                  <div className="mt-3">
                    <label className="block text-xs font-medium text-gray-600 mb-1">Image Alt Text</label>
                    <input type="text" value={formData.altText} onChange={(e) => handleChange('altText', e.target.value)} className="w-full px-3 py-1.5 border rounded text-sm focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Describe the image..." />
                  </div>
                </div>
              )}

              {showVideo && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Video URL</label>
                  <input type="text" value={formData.videoUrl} onChange={(e) => handleChange('videoUrl', e.target.value)} placeholder="https://youtube.com/watch?v=..." className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm" />
                </div>
              )}
            </div>
          )}

          {/* ===== BUTTONS SECTION ===== */}
          {activeSection === 'buttons' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">Dynamic Buttons</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Add multiple buttons with custom styles</p>
                </div>
                <button
                  onClick={addButton}
                  className="px-3 py-1.5 bg-green-600 text-white rounded text-xs font-medium hover:bg-green-700 flex items-center gap-1"
                >
                  <Plus size={14} /> Add Button
                </button>
              </div>

              {buttons.length === 0 && (
                <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-lg">
                  <p className="text-gray-400 text-sm mb-2">No buttons added</p>
                  <button onClick={addButton} className="text-blue-600 text-sm hover:underline">
                    + Add your first button
                  </button>
                </div>
              )}

              {buttons.map((btn, index) => (
                <div key={index} className="border rounded-lg p-4 bg-gray-50 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GripVertical size={14} className="text-gray-400" />
                      <span className="text-xs font-semibold text-gray-600">Button {index + 1}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {index > 0 && (
                        <button onClick={() => moveButton(index, index - 1)} className="text-xs text-gray-500 hover:text-blue-600 px-1">↑</button>
                      )}
                      {index < buttons.length - 1 && (
                        <button onClick={() => moveButton(index, index + 1)} className="text-xs text-gray-500 hover:text-blue-600 px-1">↓</button>
                      )}
                      <button onClick={() => removeButton(index)} className="w-6 h-6 text-red-500 hover:bg-red-50 rounded flex items-center justify-center">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Button Text + URL */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Button Text</label>
                      <input type="text" value={btn.text} onChange={(e) => updateButton(index, 'text', e.target.value)} className="w-full px-3 py-1.5 border rounded text-sm focus:ring-1 focus:ring-blue-500 outline-none" placeholder="Read More" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Button URL</label>
                      <input type="text" value={btn.url} onChange={(e) => updateButton(index, 'url', e.target.value)} className="w-full px-3 py-1.5 border rounded text-sm focus:ring-1 focus:ring-blue-500 outline-none" placeholder="/about" />
                    </div>
                  </div>

                  {/* Button Colors */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Background Color</label>
                      <div className="flex items-center gap-2">
                        <input type="color" value={btn.bgColor} onChange={(e) => updateButton(index, 'bgColor', e.target.value)} className="w-8 h-8 rounded border cursor-pointer" />
                        <input type="text" value={btn.bgColor} onChange={(e) => updateButton(index, 'bgColor', e.target.value)} className="flex-1 px-2 py-1.5 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Text Color</label>
                      <div className="flex items-center gap-2">
                        <input type="color" value={btn.textColor} onChange={(e) => updateButton(index, 'textColor', e.target.value)} className="w-8 h-8 rounded border cursor-pointer" />
                        <input type="text" value={btn.textColor} onChange={(e) => updateButton(index, 'textColor', e.target.value)} className="flex-1 px-2 py-1.5 border rounded text-xs focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>

                  {/* Border Radius + Size */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Border Radius (px)</label>
                      <input type="number" value={btn.borderRadius} onChange={(e) => updateButton(index, 'borderRadius', e.target.value)} className="w-full px-3 py-1.5 border rounded text-sm focus:ring-1 focus:ring-blue-500 outline-none" min="0" max="50" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">Size</label>
                      <select value={btn.size} onChange={(e) => updateButton(index, 'size', e.target.value)} className="w-full px-3 py-1.5 border rounded text-sm focus:ring-1 focus:ring-blue-500 outline-none">
                        <option value="sm">Small</option>
                        <option value="md">Medium</option>
                        <option value="lg">Large</option>
                      </select>
                    </div>
                  </div>

                  {/* Live Preview */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Preview</label>
                    <div className="bg-white border rounded p-3">
                      <span
                        style={{
                          backgroundColor: btn.bgColor,
                          color: btn.textColor,
                          borderRadius: `${btn.borderRadius}px`,
                          padding: btn.size === 'sm' ? '4px 12px' : btn.size === 'lg' ? '12px 32px' : '8px 20px',
                          fontSize: btn.size === 'sm' ? '12px' : btn.size === 'lg' ? '16px' : '14px',
                          display: 'inline-block',
                          fontWeight: 500,
                        }}
                      >
                        {btn.text || 'Button'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ===== COLORS SECTION ===== */}
          {activeSection === 'colors' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-1">Component Colors</h3>
                <p className="text-xs text-gray-500">Customize the colors for this component</p>
              </div>

              {/* Background Color */}
              <ColorField label="Background Color" value={formData.backgroundColor} onChange={(v) => handleChange('backgroundColor', v)} />

              {/* Text Color */}
              <ColorField label="Text Color (General)" value={formData.textColor} onChange={(v) => handleChange('textColor', v)} />

              {/* Title Color */}
              <ColorField label="Title Color" value={formData.titleColor} onChange={(v) => handleChange('titleColor', v)} />

              {/* Description Color */}
              <ColorField label="Description Color" value={formData.descriptionColor} onChange={(v) => handleChange('descriptionColor', v)} />

              {/* Overlay (for banner/video) */}
              {['banner', 'video_banner', 'video_card'].includes(type) && (
                <>
                  <ColorField label="Overlay Color" value={formData.overlayColor} onChange={(v) => handleChange('overlayColor', v)} />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Overlay Opacity ({formData.overlayOpacity}%)
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={formData.overlayOpacity}
                      onChange={(e) => handleChange('overlayOpacity', e.target.value)}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                      <span>Transparent</span>
                      <span>Opaque</span>
                    </div>
                  </div>
                </>
              )}

              {/* Border Color */}
              <ColorField label="Border Color" value={formData.borderColor} onChange={(v) => handleChange('borderColor', v)} />

              {/* Live Preview */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Live Preview</label>
                <div
                  className="rounded-lg p-6 border"
                  style={{
                    backgroundColor: formData.backgroundColor || '#ffffff',
                    borderColor: formData.borderColor || '#e5e7eb',
                  }}
                >
                  <h4
                    className="text-lg font-bold mb-2"
                    style={{ color: formData.titleColor || formData.textColor || '#111827' }}
                  >
                    {formData.title || 'Title Preview'}
                  </h4>
                  <p
                    className="text-sm"
                    style={{ color: formData.descriptionColor || formData.textColor || '#4b5563' }}
                  >
                    {formData.description?.substring(0, 100) || 'Description preview text...'}
                  </p>
                  {buttons.length > 0 && (
                    <div className="flex gap-2 mt-3">
                      {buttons.map((btn, i) => (
                        <span
                          key={i}
                          style={{
                            backgroundColor: btn.bgColor,
                            color: btn.textColor,
                            borderRadius: `${btn.borderRadius}px`,
                            padding: btn.size === 'sm' ? '4px 12px' : btn.size === 'lg' ? '12px 32px' : '8px 20px',
                            fontSize: btn.size === 'sm' ? '12px' : btn.size === 'lg' ? '16px' : '14px',
                            fontWeight: 500,
                          }}
                        >
                          {btn.text}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t flex justify-end gap-3 flex-shrink-0">
          <button onClick={onClose} className="px-5 py-2 border rounded-lg text-sm hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={handleSave} className="px-5 py-2 bg-orange-500 text-white rounded-lg text-sm hover:bg-orange-600 font-medium">
            Update & Continue
          </button>
          <button onClick={handleSave} className="px-5 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 font-medium">
            Update
          </button>
        </div>
      </div>
    </div>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={value || '#000000'}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded border cursor-pointer flex-shrink-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
          className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
        />
        {value && (
          <button
            onClick={() => onChange('')}
            className="text-xs text-gray-400 hover:text-red-500 px-2"
            title="Clear color"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
