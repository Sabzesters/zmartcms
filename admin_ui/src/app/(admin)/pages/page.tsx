'use client';
import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  ColumnDef,
  SortingState,
} from '@tanstack/react-table';
import {
  fetchPages,
  createPage,
  deletePage,
  updatePage,
} from '@/lib/services/pageService';
import type { Page } from '@/lib/types/page';
import toast from 'react-hot-toast';
import {
  Pencil,
  Trash2,
  Eye,
  Copy,
  ToggleLeft,
  ToggleRight,
  ArrowUpDown,
  Plus,
} from 'lucide-react';

export default function PageListPage() {
  const router = useRouter();
  const [pages, setPages] = useState<Page[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'enabled' | 'disabled'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPageUrl, setNewPageUrl] = useState('');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const loadPages = async () => {
    setLoading(true);
    try {
      const data = await fetchPages();
      setPages(data || []);
    } catch {
      toast.error('Failed to load pages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPages();
  }, []);

  const filteredPages = useMemo(() => {
    if (filter === 'enabled') return pages.filter((p) => p.pageStatus);
    if (filter === 'disabled') return pages.filter((p) => !p.pageStatus);
    return pages;
  }, [pages, filter]);

  const handleToggleStatus = async (page: Page) => {
    try {
      await updatePage(page.id, { pageStatus: !page.pageStatus });
      setPages((prev) =>
        prev.map((p) =>
          p.id === page.id ? { ...p, pageStatus: !p.pageStatus } : p
        )
      );
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleToggleSitemap = async (page: Page) => {
    try {
      await updatePage(page.id, { sitemapEnabled: !page.sitemapEnabled });
      setPages((prev) =>
        prev.map((p) =>
          p.id === page.id
            ? { ...p, sitemapEnabled: !p.sitemapEnabled }
            : p
        )
      );
    } catch {
      toast.error('Failed to update sitemap');
    }
  };

  const handleAddPage = async () => {
    if (!newPageUrl.trim()) {
      toast.error('Page URL is required');
      return;
    }
    try {
      await createPage({
        pageUrl: newPageUrl.trim(),
        pageStatus: true,
        sitemapEnabled: true,
        sortOrder: pages.length + 1,
        status: true,
      });
      toast.success('Page created');
      setShowAddModal(false);
      setNewPageUrl('');
      loadPages();
    } catch {
      toast.error('Failed to create page');
    }
  };

  const handleDelete = async (page: Page) => {
    if (!confirm('Are you sure you want to delete this page?')) return;
    try {
      await deletePage(page.id);
      toast.success('Page deleted');
      loadPages();
    } catch {
      toast.error('Failed to delete page');
    }
  };

  const handleBulkDelete = async () => {
    const selected = table
      .getSelectedRowModel()
      .rows.map((r) => r.original);
    if (selected.length === 0) return;
    if (!confirm(`Delete ${selected.length} pages?`)) return;
    try {
      await Promise.all(selected.map((r) => deletePage(r.id)));
      toast.success(`Deleted ${selected.length} pages`);
      setRowSelection({});
      loadPages();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const columns = useMemo<ColumnDef<Page, unknown>[]>(
    () => [
      {
        id: 'select',
        header: ({ table: t }) => (
          <input
            type="checkbox"
            checked={t.getIsAllRowsSelected()}
            onChange={t.getToggleAllRowsSelectedHandler()}
            className="rounded"
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
            className="rounded"
          />
        ),
        size: 40,
      },
      {
        id: 'index',
        header: '#',
        cell: ({ row }) => (
          <span className="text-gray-500 text-xs">{row.index + 1}</span>
        ),
        size: 50,
      },
      {
        accessorKey: 'pageUrl',
        header: 'Page URL',
        cell: ({ row }) => (
          <span className="text-blue-700 font-medium text-sm">
            {row.original.pageUrl}
          </span>
        ),
      },
      {
        accessorKey: 'pageStatus',
        header: 'Page Status',
        cell: ({ row }) => (
          <button
            onClick={() => handleToggleStatus(row.original)}
            className="flex items-center gap-1"
          >
            {row.original.pageStatus ? (
              <>
                <ToggleRight size={20} className="text-green-500" />
                <span className="text-green-600 text-xs font-medium">Yes</span>
              </>
            ) : (
              <>
                <ToggleLeft size={20} className="text-red-400" />
                <span className="text-red-500 text-xs font-medium">No</span>
              </>
            )}
          </button>
        ),
      },
      {
        accessorKey: 'sitemapEnabled',
        header: 'Site map',
        cell: ({ row }) => (
          <button
            onClick={() => handleToggleSitemap(row.original)}
            className="flex items-center gap-1"
          >
            {row.original.sitemapEnabled ? (
              <>
                <ToggleRight size={20} className="text-green-500" />
                <span className="text-green-600 text-xs font-medium">Yes</span>
              </>
            ) : (
              <>
                <ToggleLeft size={20} className="text-red-400" />
                <span className="text-red-500 text-xs font-medium">No</span>
              </>
            )}
          </button>
        ),
      },
      {
        id: 'actions',
        header: 'Action',
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            <button
              onClick={() => router.push(`/pages/${row.original.id}`)}
              className="w-7 h-7 rounded flex items-center justify-center text-white bg-blue-500 hover:bg-blue-600 transition-colors"
              title="Edit Page"
            >
              <Pencil size={13} />
            </button>
            <button
              onClick={() => router.push(`/pages/${row.original.id}`)}
              className="w-7 h-7 rounded flex items-center justify-center text-white bg-teal-500 hover:bg-teal-600 transition-colors"
              title="View Page Details"
            >
              <Eye size={13} />
            </button>
            <button
              onClick={() => {
                navigator.clipboard.writeText(row.original.pageUrl);
                toast.success('URL copied');
              }}
              className="w-7 h-7 rounded flex items-center justify-center text-white bg-cyan-500 hover:bg-cyan-600 transition-colors"
              title="Copy URL"
            >
              <Copy size={13} />
            </button>
            <button
              onClick={() => handleToggleStatus(row.original)}
              className={`w-7 h-7 rounded flex items-center justify-center text-white transition-colors ${
                row.original.pageStatus
                  ? 'bg-green-500 hover:bg-green-600'
                  : 'bg-orange-500 hover:bg-orange-600'
              }`}
              title="Toggle Status"
            >
              {row.original.pageStatus ? (
                <ToggleRight size={13} />
              ) : (
                <ToggleLeft size={13} />
              )}
            </button>
            <button
              onClick={() => handleDelete(row.original)}
              className="w-7 h-7 rounded flex items-center justify-center text-white bg-red-500 hover:bg-red-600 transition-colors"
              title="Delete Page"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ),
        size: 200,
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredPages,
    columns,
    state: { sorting, globalFilter, rowSelection },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState: { pagination: { pageSize: 100 } },
  });

  const selectedCount = Object.keys(rowSelection).length;

  return (
    <div>
      {/* Title */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Pages</h1>
      </div>

      {/* Filter Buttons Row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('enabled')}
            className={`px-4 py-1.5 rounded text-xs font-semibold transition-colors ${
              filter === 'enabled'
                ? 'bg-green-600 text-white'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            Enable
          </button>
          <button
            onClick={() => setFilter('disabled')}
            className={`px-4 py-1.5 rounded text-xs font-semibold transition-colors ${
              filter === 'disabled'
                ? 'bg-red-700 text-white'
                : 'bg-red-500 text-white hover:bg-red-600'
            }`}
          >
            Disable All
          </button>
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded text-xs font-semibold transition-colors ${
              filter === 'all'
                ? 'bg-orange-600 text-white'
                : 'bg-orange-500 text-white hover:bg-orange-600'
            }`}
          >
            All Pages
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-1.5 rounded text-xs font-semibold bg-blue-500 text-white hover:bg-blue-600 transition-colors"
          >
            + Create
          </button>
        </div>

        <div className="flex items-center gap-2">
          {selectedCount > 0 && (
            <button
              onClick={handleBulkDelete}
              className="px-3 py-1.5 bg-red-600 text-white rounded text-xs font-semibold hover:bg-red-700 flex items-center gap-1"
            >
              <Trash2 size={12} />
              Delete ({selectedCount})
            </button>
          )}
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-1.5 rounded text-xs font-semibold bg-green-600 text-white hover:bg-green-700 flex items-center gap-1"
          >
            <Plus size={12} />
            Add Page
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading...</div>
      ) : (
        <div className="bg-white rounded-lg shadow">
          {/* Table header with Show entries + Search */}
          <div className="px-4 py-3 flex items-center justify-between border-b">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              Show
              <select
                value={table.getState().pagination.pageSize}
                onChange={(e) => table.setPageSize(Number(e.target.value))}
                className="border rounded px-2 py-1 text-xs"
              >
                {[10, 25, 50, 100].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              entries
            </div>
            <div>
              <input
                type="text"
                placeholder="Search..."
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="border rounded px-3 py-1.5 text-xs w-48 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Table body */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((header) => (
                      <th
                        key={header.id}
                        className="text-left px-4 py-3 font-semibold text-gray-600 text-xs whitespace-nowrap"
                      >
                        {header.isPlaceholder ? null : (
                          <div
                            className={`flex items-center gap-1 ${
                              header.column.getCanSort()
                                ? 'cursor-pointer select-none'
                                : ''
                            }`}
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                            {header.column.getCanSort() && (
                              <ArrowUpDown
                                size={12}
                                className="text-gray-400"
                              />
                            )}
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={columns.length}
                      className="text-center py-8 text-gray-500"
                    >
                      No pages found
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row, idx) => (
                    <tr
                      key={row.id}
                      className={`border-b hover:bg-blue-50/50 transition-colors ${
                        idx % 2 === 1 ? 'bg-gray-50/50' : ''
                      }`}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="px-4 py-2.5 whitespace-nowrap"
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-4 py-3 flex items-center justify-between border-t text-xs text-gray-600">
            <div>
              Showing{' '}
              {table.getState().pagination.pageIndex *
                table.getState().pagination.pageSize +
                1}{' '}
              to{' '}
              {Math.min(
                (table.getState().pagination.pageIndex + 1) *
                  table.getState().pagination.pageSize,
                table.getFilteredRowModel().rows.length
              )}{' '}
              of {table.getFilteredRowModel().rows.length} entries
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                Previous
              </button>
              <span className="px-3 py-1 bg-blue-600 text-white rounded text-xs">
                {table.getState().pagination.pageIndex + 1}
              </span>
              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Page Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="px-6 py-4 border-b">
              <h2 className="text-lg font-semibold">Add New Page</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Page URL *
                </label>
                <input
                  type="text"
                  value={newPageUrl}
                  onChange={(e) => setNewPageUrl(e.target.value)}
                  placeholder="e.g., home.html"
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleAddPage()}
                />
              </div>
            </div>
            <div className="px-6 py-4 border-t flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewPageUrl('');
                }}
                className="px-4 py-2 border rounded text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPage}
                className="px-4 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
