'use client';
import { useEffect, useState, useMemo, use } from 'react';
import { useRouter } from 'next/navigation';
import { ColumnDef } from '@tanstack/react-table';
import DataTable from '@/components/DataTable';
import { api } from '@/lib/api';
import { moduleConfigs } from '@/lib/moduleConfig';
import toast from 'react-hot-toast';

interface ModulePageProps {
  params: Promise<{ module: string }>;
}

export default function ModulePage({ params }: ModulePageProps) {
  const { module: moduleName } = use(params);
  const router = useRouter();
  const [data, setData] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Record<string, unknown> | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});

  const config = moduleConfigs[moduleName];

  useEffect(() => {
    if (config) {
      fetchData();
    }
  }, [moduleName]);

  const fetchData = async () => {
    if (!config) return;
    setLoading(true);
    try {
      const res = await api.get<{ data: Record<string, unknown>[] }>(config.apiPath);
      setData(res.data || []);
    } catch {
      toast.error('Failed to load data');
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const columns = useMemo<ColumnDef<Record<string, unknown>, unknown>[]>(() => {
    if (!config) return [];
    return config.columns.map((col) => ({
      accessorKey: col.accessor,
      header: col.header,
      cell: ({ getValue }) => {
        const val = getValue();
        if (val === null || val === undefined) return '-';
        if (typeof val === 'boolean') return val ? 'Yes' : 'No';
        return String(val);
      },
    }));
  }, [config]);

  const handleAdd = () => {
    setEditingItem(null);
    const initial: Record<string, string> = {};
    config?.columns.forEach((col) => {
      initial[col.accessor] = '';
    });
    setFormData(initial);
    setShowModal(true);
  };

  const handleEdit = (row: Record<string, unknown>) => {
    setEditingItem(row);
    const initial: Record<string, string> = {};
    config?.columns.forEach((col) => {
      initial[col.accessor] = row[col.accessor] != null ? String(row[col.accessor]) : '';
    });
    setFormData(initial);
    setShowModal(true);
  };

  const handleDelete = async (row: Record<string, unknown>) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      await api.delete(`${config.apiPath}/${row.id}`);
      toast.success('Deleted successfully');
      fetchData();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleBulkDelete = async (rows: Record<string, unknown>[]) => {
    if (
      !confirm(`Are you sure you want to delete ${rows.length} items?`)
    )
      return;
    try {
      await Promise.all(
        rows.map((r) => api.delete(`${config.apiPath}/${r.id}`))
      );
      toast.success(`Deleted ${rows.length} items`);
      fetchData();
    } catch {
      toast.error('Failed to delete some items');
    }
  };

  const handleSave = async () => {
    try {
      if (editingItem) {
        await api.put(`${config.apiPath}/${editingItem.id}`, formData);
        toast.success('Updated successfully');
      } else {
        await api.post(config.apiPath, formData);
        toast.success('Created successfully');
      }
      setShowModal(false);
      fetchData();
    } catch {
      toast.error('Failed to save');
    }
  };

  if (!config) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl text-gray-500">Module not found: {moduleName}</h2>
        <button
          onClick={() => router.push('/')}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{config.title}</h1>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : (
        <DataTable
          columns={columns}
          data={data}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onBulkDelete={handleBulkDelete}
          addButtonText={`Add ${config.title}`}
        />
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4">
            <div className="px-6 py-4 border-b">
              <h2 className="text-lg font-semibold">
                {editingItem ? 'Edit' : 'Add'} {config.title}
              </h2>
            </div>
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              {config.columns.map((col) => (
                <div key={col.accessor}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {col.header}
                  </label>
                  <input
                    type="text"
                    value={formData[col.accessor] || ''}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [col.accessor]: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
              ))}
            </div>
            <div className="px-6 py-4 border-t flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-900 text-white rounded text-sm hover:bg-blue-800"
              >
                {editingItem ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
