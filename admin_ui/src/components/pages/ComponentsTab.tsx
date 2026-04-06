'use client';
import { useEffect, useState, useCallback } from 'react';
import {
  fetchComponentsByPage,
  createComponent,
  deleteComponent,
  updateComponent,
  reorderComponents,
} from '@/lib/services/pageService';
import type { PageComponent } from '@/lib/types/page';
import { COMPONENT_PALETTE } from '@/lib/types/page';
import ComponentEditModal from './ComponentEditModal';
import toast from 'react-hot-toast';
import {
  Plus,
  Copy,
  Search,
  GripVertical,
  Video,
  FileText,
  LayoutList,
  Image,
  PlayCircle,
  Circle,
  BookOpen,
  Cpu,
  MapPin,
  Phone,
  Star,
  Layers,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  banner: <Layers size={16} className="text-blue-600" />,
  video_card: <Video size={16} className="text-purple-600" />,
  text_card_2: <FileText size={16} className="text-green-600" />,
  text_card: <FileText size={16} className="text-teal-600" />,
  introduction_flex: <LayoutList size={16} className="text-orange-600" />,
  image_card_text: <Image size={16} className="text-pink-600" />,
  video_banner: <PlayCircle size={16} className="text-red-600" />,
  circular_image: <Circle size={16} className="text-indigo-600" />,
  case_studies: <BookOpen size={16} className="text-amber-600" />,
  service_technology: <Cpu size={16} className="text-cyan-600" />,
  service_city: <MapPin size={16} className="text-emerald-600" />,
  contact_grid: <Phone size={16} className="text-blue-600" />,
  reviews_entry: <Star size={16} className="text-yellow-600" />,
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8087/api';

interface ComponentsTabProps {
  pageId: number;
}

export default function ComponentsTab({ pageId }: ComponentsTabProps) {
  const [components, setComponents] = useState<PageComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingComponent, setEditingComponent] = useState<PageComponent | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [dragSourceIndex, setDragSourceIndex] = useState<number | null>(null);
  const [dragFromPalette, setDragFromPalette] = useState<string | null>(null);

  const loadComponents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchComponentsByPage(pageId);
      setComponents(data || []);
    } catch {
      setComponents([]);
    } finally {
      setLoading(false);
    }
  }, [pageId]);

  useEffect(() => {
    loadComponents();
  }, [loadComponents]);

  const getDefaultData = (componentType: string) => {
    switch (componentType) {
      case 'banner':
        return {
          title: 'Welcome to Our Website',
          description: 'Explore our latest features and content.',
          buttonText: 'Read More',
          buttonUrl: '#',
        };
      case 'image_card_text':
        return {
          title: 'Welcome to Our Website',
          description:
            'Discover a world of possibilities with our latest features, fresh updates, and curated content. Stay informed, explore new tools, and enjoy a seamless experience designed to help you get the most out of our platform.',
          buttonText: 'Read More',
        };
      case 'video_card':
      case 'video_banner':
        return {
          title: 'Welcome to Our Website',
          description: 'Watch our latest video content.',
          videoUrl: '',
        };
      case 'case_studies':
        return {
          title: 'Our Website',
          description:
            'Discover a world of possibilities with our latest features, fresh updates, and curated content.',
        };
      default:
        return {
          title: 'Welcome to Our Website',
          description:
            'Discover a world of possibilities with our latest features, fresh updates, and curated content. Stay informed, explore new tools, and enjoy a seamless experience designed to help you get the most out of our platform.',
        };
    }
  };

  const handleAddComponent = async (componentType: string) => {
    try {
      await createComponent({
        page: { id: pageId },
        componentType,
        componentData: JSON.stringify(getDefaultData(componentType)),
        sortOrder: components.length + 1,
        status: true,
      });
      toast.success('Component added');
      loadComponents();
    } catch {
      toast.error('Failed to add component');
    }
  };

  const handleDeleteComponent = async (id: number) => {
    if (!confirm('Delete this component?')) return;
    try {
      await deleteComponent(id);
      toast.success('Component deleted');
      loadComponents();
    } catch {
      toast.error('Failed to delete component');
    }
  };

  const handleSaveComponent = async (id: number, data: Record<string, unknown>) => {
    try {
      await updateComponent(id, { componentData: JSON.stringify(data) });
      toast.success('Component updated');
      setEditingComponent(null);
      loadComponents();
    } catch {
      toast.error('Failed to update component');
    }
  };

  // --- Drag from palette ---
  const handlePaletteDragStart = (e: React.DragEvent, componentType: string) => {
    setDragFromPalette(componentType);
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('text/plain', componentType);
  };

  // --- Drag to reorder ---
  const handleReorderDragStart = (e: React.DragEvent, index: number) => {
    setDragSourceIndex(index);
    setDragFromPalette(null);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = dragFromPalette ? 'copy' : 'move';
    setDragOverIndex(index);
  };

  const handleDropOnPreview = async (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    setDragOverIndex(null);

    if (dragFromPalette) {
      // Adding new component from palette at specific position
      try {
        await createComponent({
          page: { id: pageId },
          componentType: dragFromPalette,
          componentData: JSON.stringify(getDefaultData(dragFromPalette)),
          sortOrder: targetIndex + 1,
          status: true,
        });
        toast.success('Component added');
        loadComponents();
      } catch {
        toast.error('Failed to add component');
      }
      setDragFromPalette(null);
      return;
    }

    if (dragSourceIndex !== null && dragSourceIndex !== targetIndex) {
      // Reorder
      const updated = [...components];
      const [removed] = updated.splice(dragSourceIndex, 1);
      updated.splice(targetIndex, 0, removed);
      setComponents(updated);

      try {
        await reorderComponents(
          updated.map((c, i) => ({ id: c.id, sortOrder: i + 1 }))
        );
        toast.success('Components reordered');
      } catch {
        toast.error('Failed to reorder');
        loadComponents();
      }
    }
    setDragSourceIndex(null);
  };

  const handleDropOnEmptyArea = async (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverIndex(null);

    if (dragFromPalette) {
      await handleAddComponent(dragFromPalette);
      setDragFromPalette(null);
    }
  };

  const handleDragEnd = () => {
    setDragOverIndex(null);
    setDragSourceIndex(null);
    setDragFromPalette(null);
  };

  const filteredPalette = COMPONENT_PALETTE.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const parseData = (dataStr: string) => {
    try {
      return JSON.parse(dataStr);
    } catch {
      return {};
    }
  };

  const getLabel = (type: string) => {
    return COMPONENT_PALETTE.find((p) => p.type === type)?.label || type.replace(/_/g, ' ');
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-500">Loading components...</div>;
  }

  return (
    <div className="flex min-h-[600px]">
      {/* Left Sidebar - Component Palette */}
      <div className="w-52 border-r bg-gray-50 flex-shrink-0 flex flex-col">
        <div className="p-3 border-b">
          <p className="text-[11px] text-gray-500 mb-2">
            Note: (Add components to create page content.)
          </p>
          <div className="relative">
            <Search size={13} className="absolute left-2 top-2 text-gray-400" />
            <input
              type="text"
              placeholder="Search Components"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-7 pr-2 py-1.5 border rounded text-[11px] focus:ring-1 focus:ring-blue-500 outline-none bg-white"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-1">
          {filteredPalette.map((item) => (
            <div
              key={item.type}
              draggable
              onDragStart={(e) => handlePaletteDragStart(e, item.type)}
              onDragEnd={handleDragEnd}
              className="flex items-center justify-between px-3 py-2 mx-1 rounded hover:bg-white border border-transparent hover:border-gray-200 cursor-grab active:cursor-grabbing transition-all hover:shadow-sm"
            >
              <div className="flex items-center gap-2">
                {ICON_MAP[item.type] || <FileText size={16} className="text-gray-500" />}
                <span className="text-[11px] font-medium text-gray-700">
                  {item.label}
                </span>
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddComponent(item.type);
                  }}
                  className="w-5 h-5 flex items-center justify-center rounded text-gray-400 hover:text-green-600 hover:bg-green-50 transition-colors"
                  title={`Add ${item.label}`}
                >
                  <Plus size={13} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddComponent(item.type);
                  }}
                  className="w-5 h-5 flex items-center justify-center rounded text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  title={`Duplicate ${item.label}`}
                >
                  <Copy size={11} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Area - Component Preview */}
      <div
        className="flex-1 p-4 overflow-y-auto"
        onDragOver={(e) => {
          e.preventDefault();
          if (components.length === 0) e.dataTransfer.dropEffect = 'copy';
        }}
        onDrop={components.length === 0 ? handleDropOnEmptyArea : undefined}
      >
        {components.length === 0 ? (
          <div
            className={`text-center py-20 border-2 border-dashed rounded-lg transition-colors ${
              dragFromPalette ? 'border-blue-400 bg-blue-50' : 'border-gray-300'
            }`}
          >
            <p className="text-lg text-gray-400 mb-2">No components added yet</p>
            <p className="text-sm text-gray-400">
              Drag components from the sidebar or click + to add
            </p>
          </div>
        ) : (
          <div className="space-y-0">
            {components.map((comp, index) => {
              const data = parseData(comp.componentData);
              const isOver = dragOverIndex === index;
              return (
                <div key={comp.id}>
                  {/* Drop zone indicator */}
                  {isOver && (
                    <div className="h-1 bg-blue-500 rounded mx-2 my-1 transition-all" />
                  )}
                  <div
                    draggable
                    onDragStart={(e) => handleReorderDragStart(e, index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDrop={(e) => handleDropOnPreview(e, index)}
                    onDragEnd={handleDragEnd}
                    className={`border-2 border-dashed rounded-lg relative group transition-all mb-2 ${
                      dragSourceIndex === index
                        ? 'opacity-40 border-gray-300'
                        : 'border-blue-200 hover:border-blue-400'
                    }`}
                  >
                    {/* Drag handle + Edit button row */}
                    <div className="absolute top-2 left-2 z-10 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity">
                      <GripVertical size={16} className="text-gray-400" />
                    </div>

                    {/* Edit button - top right */}
                    <div className="absolute top-2 right-2 z-10">
                      <button
                        onClick={() => setEditingComponent(comp)}
                        className="px-3 py-1 bg-orange-500 text-white rounded text-[11px] hover:bg-orange-600 flex items-center gap-1 shadow-sm"
                      >
                        Edit {getLabel(comp.componentType)}
                      </button>
                    </div>

                    {/* Delete button - bottom right */}
                    <div className="absolute bottom-2 right-2 z-10">
                      <button
                        onClick={() => handleDeleteComponent(comp.id)}
                        className="w-7 h-7 bg-white border-2 border-red-300 text-red-500 rounded-full flex items-center justify-center hover:bg-red-50 hover:border-red-500 shadow-sm transition-colors"
                        title="Remove component"
                      >
                        <span className="text-lg font-bold leading-none">-</span>
                      </button>
                    </div>

                    {/* Component Preview */}
                    <ComponentPreview type={comp.componentType} data={data} />
                  </div>
                </div>
              );
            })}
            {/* Final drop zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverIndex(components.length);
              }}
              onDrop={(e) => handleDropOnPreview(e, components.length)}
              className={`h-8 rounded transition-colors ${
                dragOverIndex === components.length
                  ? 'bg-blue-50 border-2 border-dashed border-blue-400'
                  : ''
              }`}
            />
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingComponent && (
        <ComponentEditModal
          component={editingComponent}
          onSave={(data) => handleSaveComponent(editingComponent.id, data)}
          onClose={() => setEditingComponent(null)}
        />
      )}
    </div>
  );
}

// ---- Dynamic Buttons Renderer ----
interface DynButton {
  text: string;
  url: string;
  bgColor: string;
  textColor: string;
  borderRadius: string;
  size: 'sm' | 'md' | 'lg';
}

function RenderButtons({ data }: { data: Record<string, unknown> }) {
  const buttons = data.buttons as DynButton[] | undefined;
  const legacyText = data.buttonText as string;
  const legacyColor = (data.buttonColor as string) || '#22c55e';

  if (buttons && buttons.length > 0) {
    return (
      <div className="flex flex-wrap gap-2 mt-3">
        {buttons.map((btn, i) => (
          <span
            key={i}
            style={{
              backgroundColor: btn.bgColor || '#22c55e',
              color: btn.textColor || '#ffffff',
              borderRadius: `${btn.borderRadius || 4}px`,
              padding:
                btn.size === 'sm'
                  ? '4px 14px'
                  : btn.size === 'lg'
                  ? '12px 32px'
                  : '8px 20px',
              fontSize:
                btn.size === 'sm' ? '12px' : btn.size === 'lg' ? '16px' : '14px',
              fontWeight: 500,
              display: 'inline-block',
            }}
          >
            {btn.text || 'Button'}
          </span>
        ))}
      </div>
    );
  }

  if (legacyText) {
    return (
      <div className="mt-3">
        <span
          className="inline-block px-5 py-2 rounded text-sm font-medium"
          style={{ backgroundColor: legacyColor, color: '#ffffff' }}
        >
          {legacyText}
        </span>
      </div>
    );
  }

  return null;
}

// ---- Component Preview Renderer ----
function ComponentPreview({
  type,
  data,
}: {
  type: string;
  data: Record<string, unknown>;
}) {
  const title = (data.title as string) || 'Welcome to Our Website';
  const description =
    (data.description as string) ||
    'Discover a world of possibilities with our latest features, fresh updates, and curated content. Stay informed, explore new tools, and enjoy a seamless experience designed to help you get the most out of our platform.';
  const imageUrl = data.imageUrl as string;
  const bgColor = (data.backgroundColor as string) || '';
  const txtColor = (data.textColor as string) || '';
  const titleClr = (data.titleColor as string) || txtColor || '';
  const descClr = (data.descriptionColor as string) || txtColor || '';
  const overlayClr = (data.overlayColor as string) || '#000000';
  const overlayOp = parseInt((data.overlayOpacity as string) || '40', 10) / 100;
  const borderClr = (data.borderColor as string) || '';

  switch (type) {
    case 'banner':
      return (
        <div
          className="relative rounded-lg overflow-hidden"
          style={{ minHeight: '220px', backgroundColor: bgColor || undefined }}
        >
          {imageUrl ? (
            <img src={imageUrl} alt={title} className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700" />
          )}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: overlayClr, opacity: overlayOp }}
          />
          <div className="relative z-[1] flex flex-col items-center justify-center text-center py-16 px-8">
            <h2 className="text-3xl font-bold mb-3" style={{ color: titleClr || '#ffffff' }}>{title}</h2>
            <p className="text-sm mb-4 max-w-lg" style={{ color: descClr || '#e5e7eb' }}>{description}</p>
            <RenderButtons data={data} />
          </div>
          <div className="absolute bottom-1 right-2 text-[9px] text-gray-400">
            Copyrights &copy; 2018 Desss CMS. All rights reserved.
          </div>
        </div>
      );

    case 'text_card':
    case 'text_card_2':
    case 'introduction_flex':
      return (
        <div
          className="p-6 rounded-lg"
          style={{
            backgroundColor: bgColor || undefined,
            borderColor: borderClr || undefined,
            border: borderClr ? `1px solid ${borderClr}` : undefined,
          }}
        >
          <h3 className="text-xl font-bold mb-3" style={{ color: titleClr || '#111827' }}>{title}</h3>
          <p className="text-sm leading-relaxed" style={{ color: descClr || '#4b5563' }}>{description}</p>
          <RenderButtons data={data} />
        </div>
      );

    case 'image_card_text':
      return (
        <div
          className="flex gap-6 p-6 rounded-lg"
          style={{ backgroundColor: bgColor || undefined }}
        >
          <div className="w-64 h-44 bg-gray-800 rounded flex-shrink-0 overflow-hidden">
            {imageUrl ? (
              <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                <Image size={32} className="text-gray-500" />
              </div>
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-2" style={{ color: titleClr || '#111827' }}>{title}</h3>
            <p className="text-sm leading-relaxed mb-3" style={{ color: descClr || '#4b5563' }}>{description}</p>
            <RenderButtons data={data} />
          </div>
        </div>
      );

    case 'video_card':
    case 'video_banner':
      return (
        <div className="p-6">
          <div className="rounded-lg overflow-hidden relative" style={{ minHeight: '180px', backgroundColor: bgColor || '#111827' }}>
            {imageUrl ? (
              <img src={imageUrl} alt={title} className="w-full h-full object-cover absolute inset-0" />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900" />
            )}
            <div className="absolute inset-0" style={{ backgroundColor: overlayClr, opacity: overlayOp }} />
            <div className="relative z-[1] flex flex-col items-center justify-center text-center py-14">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mb-3 backdrop-blur-sm">
                <PlayCircle size={32} className="text-white" />
              </div>
              <h3 className="text-lg font-bold" style={{ color: titleClr || '#ffffff' }}>{title}</h3>
              <p className="text-sm mt-1" style={{ color: descClr || '#d1d5db' }}>{description}</p>
              <RenderButtons data={data} />
            </div>
          </div>
        </div>
      );

    case 'circular_image':
      return (
        <div className="p-6 flex flex-col items-center" style={{ backgroundColor: bgColor || undefined }}>
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 mb-4" style={{ borderColor: borderClr || '#e5e7eb' }}>
            {imageUrl ? (
              <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-700 flex items-center justify-center">
                <Circle size={48} className="text-white/50" />
              </div>
            )}
          </div>
          <h3 className="text-lg font-bold text-center" style={{ color: titleClr || '#111827' }}>{title}</h3>
          <p className="text-sm mt-1 text-center max-w-md" style={{ color: descClr || '#4b5563' }}>{description}</p>
          <RenderButtons data={data} />
        </div>
      );

    case 'case_studies':
      return (
        <div className="p-6" style={{ backgroundColor: bgColor || undefined }}>
          <div className="grid grid-cols-2 gap-6">
            {[0, 1].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="w-40 h-32 bg-gray-800 rounded flex-shrink-0 overflow-hidden">
                  {imageUrl ? (
                    <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                      <Image size={24} className="text-gray-500" />
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-bold mb-1" style={{ color: titleClr || '#111827' }}>{title || 'Our Website'}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: descClr || '#4b5563' }}>{description}</p>
                  <RenderButtons data={data} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'service_technology':
      return (
        <div className="p-6" style={{ backgroundColor: bgColor || undefined }}>
          <h3 className="text-xl font-bold mb-4" style={{ color: titleClr || '#111827' }}>{title}</h3>
          <div className="grid grid-cols-3 gap-3">
            {['Service 1', 'Service 2', 'Service 3'].map((s) => (
              <div key={s} className="rounded-lg p-3 text-center hover:shadow-md transition-shadow" style={{ border: `1px solid ${borderClr || '#e5e7eb'}` }}>
                <Cpu size={24} className="mx-auto text-blue-500 mb-2" />
                <p className="text-xs font-medium" style={{ color: descClr || '#374151' }}>{s}</p>
              </div>
            ))}
          </div>
          <RenderButtons data={data} />
        </div>
      );

    case 'contact_grid':
      return (
        <div className="p-6" style={{ backgroundColor: bgColor || undefined }}>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: <Phone size={20} />, label: 'Phone', value: '+1 234 567 890' },
              { icon: <span className="text-xl">@</span>, label: 'Email', value: 'info@example.com' },
              { icon: <MapPin size={20} />, label: 'Address', value: '123 Street, City' },
            ].map((item) => (
              <div key={item.label} className="rounded-lg p-4 text-center hover:shadow-md transition-shadow" style={{ border: `1px solid ${borderClr || '#e5e7eb'}` }}>
                <div className="w-10 h-10 mx-auto bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-2">
                  {item.icon}
                </div>
                <h4 className="font-bold text-sm" style={{ color: titleClr || '#111827' }}>{item.label}</h4>
                <p className="text-xs mt-1" style={{ color: descClr || '#6b7280' }}>{item.value}</p>
              </div>
            ))}
          </div>
          <RenderButtons data={data} />
        </div>
      );

    case 'reviews_entry':
      return (
        <div className="p-6" style={{ backgroundColor: bgColor || undefined }}>
          <div className="rounded-lg p-5" style={{ border: `1px solid ${borderClr || '#e5e7eb'}` }}>
            <div className="flex items-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={16} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <h4 className="font-bold mb-1" style={{ color: titleClr || '#111827' }}>{title}</h4>
            <p className="text-sm leading-relaxed" style={{ color: descClr || '#4b5563' }}>{description}</p>
            <p className="text-xs mt-3" style={{ color: descClr || '#9ca3af' }}>- Customer</p>
            <RenderButtons data={data} />
          </div>
        </div>
      );

    default:
      return (
        <div className="p-6" style={{ backgroundColor: bgColor || undefined }}>
          <h3 className="text-xl font-bold mb-2" style={{ color: titleClr || '#111827' }}>{title}</h3>
          <p className="text-sm leading-relaxed" style={{ color: descClr || '#4b5563' }}>{description}</p>
          <RenderButtons data={data} />
        </div>
      );
  }
}
