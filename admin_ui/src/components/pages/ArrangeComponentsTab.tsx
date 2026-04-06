'use client';
import { useEffect, useState, useRef } from 'react';
import {
  fetchComponentsByPage,
  reorderComponents,
} from '@/lib/services/pageService';
import type { PageComponent } from '@/lib/types/page';
import { COMPONENT_PALETTE } from '@/lib/types/page';
import { GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import toast from 'react-hot-toast';

interface ArrangeComponentsTabProps {
  pageId: number;
}

export default function ArrangeComponentsTab({
  pageId,
}: ArrangeComponentsTabProps) {
  const [components, setComponents] = useState<PageComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  useEffect(() => {
    loadComponents();
  }, [pageId]);

  const loadComponents = async () => {
    setLoading(true);
    try {
      const data = await fetchComponentsByPage(pageId);
      setComponents(data || []);
    } catch {
      setComponents([]);
    } finally {
      setLoading(false);
    }
  };

  const getLabel = (type: string) => {
    return (
      COMPONENT_PALETTE.find((p) => p.type === type)?.label ||
      type.replace(/_/g, ' ')
    );
  };

  const handleDragStart = (index: number) => {
    dragItem.current = index;
  };

  const handleDragEnter = (index: number) => {
    dragOverItem.current = index;
    setDragOverIndex(index);
  };

  const handleDragEnd = async () => {
    if (
      dragItem.current === null ||
      dragOverItem.current === null ||
      dragItem.current === dragOverItem.current
    ) {
      setDragOverIndex(null);
      dragItem.current = null;
      dragOverItem.current = null;
      return;
    }

    const updated = [...components];
    const draggedItemContent = updated[dragItem.current];
    updated.splice(dragItem.current, 1);
    updated.splice(dragOverItem.current, 0, draggedItemContent);
    setComponents(updated);
    setDragOverIndex(null);

    dragItem.current = null;
    dragOverItem.current = null;

    // Save to backend
    setSaving(true);
    try {
      await reorderComponents(
        updated.map((c, i) => ({ id: c.id, sortOrder: i + 1 }))
      );
      toast.success('Components reordered');
    } catch {
      toast.error('Failed to reorder');
      loadComponents();
    } finally {
      setSaving(false);
    }
  };

  const moveItem = async (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= components.length) return;
    const updated = [...components];
    const [item] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, item);
    setComponents(updated);

    setSaving(true);
    try {
      await reorderComponents(
        updated.map((c, i) => ({ id: c.id, sortOrder: i + 1 }))
      );
      toast.success('Moved');
    } catch {
      toast.error('Failed to move');
      loadComponents();
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-500">Loading...</div>;
  }

  if (components.length === 0) {
    return (
      <div className="p-6 text-center text-gray-400 py-20">
        <p className="text-lg mb-1">No components to arrange</p>
        <p className="text-sm">
          Go to the Components tab to add components first.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-2">Arrange Components List</h2>
      <p className="text-sm text-gray-500 mb-5">
        Drag and drop to reorder components, or use the arrow buttons.
      </p>

      <div className="space-y-1.5 max-w-2xl">
        {components.map((comp, index) => (
          <div
            key={comp.id}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragEnter={() => handleDragEnter(index)}
            onDragOver={(e) => e.preventDefault()}
            onDragEnd={handleDragEnd}
            className={`flex items-center gap-3 px-4 py-3 border rounded-lg transition-all select-none ${
              dragOverIndex === index
                ? 'bg-blue-50 border-blue-400 shadow-md scale-[1.02]'
                : 'bg-white hover:bg-gray-50 border-gray-200 hover:shadow-sm'
            } cursor-grab active:cursor-grabbing`}
          >
            <GripVertical size={18} className="text-gray-400 flex-shrink-0" />
            <span className="w-7 h-7 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
              {index + 1}
            </span>
            <span className="text-sm font-medium text-gray-800 flex-1">
              {getLabel(comp.componentType)}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => moveItem(index, index - 1)}
                disabled={index === 0 || saving}
                className="w-7 h-7 rounded flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400 transition-colors"
                title="Move up"
              >
                <ArrowUp size={14} />
              </button>
              <button
                onClick={() => moveItem(index, index + 1)}
                disabled={index === components.length - 1 || saving}
                className="w-7 h-7 rounded flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400 transition-colors"
                title="Move down"
              >
                <ArrowDown size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {saving && (
        <p className="text-xs text-blue-600 mt-3">Saving order...</p>
      )}
    </div>
  );
}
