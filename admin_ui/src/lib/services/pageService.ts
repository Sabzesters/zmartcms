import { api } from '@/lib/api';
import type { Page, PageComponent, PageSeo } from '@/lib/types/page';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Pages
export async function fetchPages() {
  const res = await api.get<ApiResponse<Page[]>>('/pages');
  return res.data;
}

export async function fetchPage(id: number) {
  const res = await api.get<ApiResponse<Page>>(`/pages/${id}`);
  return res.data;
}

export async function createPage(data: Partial<Page>) {
  const res = await api.post<ApiResponse<Page>>('/pages', data);
  return res.data;
}

export async function updatePage(id: number, data: Partial<Page>) {
  const res = await api.put<ApiResponse<Page>>(`/pages/${id}`, data);
  return res.data;
}

export async function deletePage(id: number) {
  return api.delete(`/pages/${id}`);
}

// Page Components
export async function fetchComponentsByPage(pageId: number) {
  const res = await api.get<ApiResponse<PageComponent[]>>(
    `/page-components/by-page/${pageId}`
  );
  return res.data;
}

export async function createComponent(data: Partial<PageComponent>) {
  const res = await api.post<ApiResponse<PageComponent>>('/page-components', data);
  return res.data;
}

export async function updateComponent(id: number, data: Partial<PageComponent>) {
  const res = await api.put<ApiResponse<PageComponent>>(`/page-components/${id}`, data);
  return res.data;
}

export async function deleteComponent(id: number) {
  return api.delete(`/page-components/${id}`);
}

export async function reorderComponents(
  components: { id: number; sortOrder: number }[]
) {
  return api.put('/page-components/reorder', components);
}

// Page SEO
export async function fetchSeoByPage(pageId: number) {
  const res = await api.get<ApiResponse<PageSeo>>(`/page-seo/by-page/${pageId}`);
  return res.data;
}

export async function createSeo(data: Partial<PageSeo>) {
  const res = await api.post<ApiResponse<PageSeo>>('/page-seo', data);
  return res.data;
}

export async function updateSeo(id: number, data: Partial<PageSeo>) {
  const res = await api.put<ApiResponse<PageSeo>>(`/page-seo/${id}`, data);
  return res.data;
}

// File upload
export async function uploadFile(file: File) {
  return api.upload(file);
}
