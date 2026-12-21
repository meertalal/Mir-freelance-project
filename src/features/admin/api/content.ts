import { apiRequest } from "./client";

export type AdminService = {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  image_alt: string;
  href: string;
  sort_order: number;
  is_published: boolean;
  show_on_home: boolean;
  home_short_text: string | null;
  home_order: number | null;
  updated_at: string;
};

export type ServiceInput = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  image_alt: string;
  sort_order: number;
  is_published: boolean;
  show_on_home: boolean;
  home_short_text: string | null;
  home_order: number | null;
};

export type AdminTestimonial = {
  id: number;
  author: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
};

export type TestimonialInput = {
  author: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
  sort_order: number;
  is_published: boolean;
};

export type AdminCaseStudy = {
  id: number; slug: string; title: string; excerpt: string; cover_image: string;
  cover_image_alt: string; body: string; project_type: string; status: "draft" | "published";
  is_published: boolean; sort_order: number; client_company: string; client_name: string;
  client_role: string; client_website: string; challenge: string; solution: string; results: string;
};
export type CaseStudyInput = Omit<AdminCaseStudy, "id">;
export type AdminBlogPost = {
  id: number; slug: string; title: string; excerpt: string; cover_image: string; cover_image_alt: string;
  body: string; category: string; status: "draft" | "published"; is_published: boolean; sort_order: number;
  author_name: string; author_role: string; author_avatar: string; meta_title: string;
  meta_description: string; meta_keywords: string;
};
export type BlogPostInput = Omit<AdminBlogPost, "id">;
export type PricingFeature = {
  text: string;
  is_enabled: boolean;
  sort_order: number;
};
export type AdminPricingPlan = {
  id: number;
  plan_key: string;
  service_type: "website" | "hourly";
  name: string;
  description: string;
  details: string;
  price: number;
  currency: string;
  original_price: number | null;
  price_label: string;
  price_interval: string;
  alternate_price: string;
  badge: string;
  icon: string;
  features_heading: string;
  features: PricingFeature[];
  min_billable_hours: number | null;
  estimated_hours: number | null;
  cta_label: string;
  cta_href: string;
  featured: boolean;
  sort_order: number;
  is_published: boolean;
  is_active: boolean;
  updated_at: string;
};
export type PricingPlanInput = Omit<AdminPricingPlan, "id" | "updated_at">;
export type AdminPricingSettings = {
  default_currency: string;
  currency_format: "symbol" | "code";
  website_visible: boolean;
  hourly_visible: boolean;
  website_heading: string;
  website_description: string;
  hourly_heading: string;
  hourly_description: string;
  default_cta_label: string;
  default_cta_href: string;
  disclaimer: string;
  updated_at: string;
};
export type PricingSettingsInput = Omit<AdminPricingSettings, "updated_at">;

export function listServices(token: string) {
  return apiRequest<{ data: AdminService[] }>("/api/admin/services", { token });
}


export function createService(token: string, input: ServiceInput) {
  return apiRequest<{ data: AdminService }>("/api/admin/services", {
    method: "POST",
    token,
    body: input,
  });
}

export function updateService(token: string, id: number, input: ServiceInput) {
  return apiRequest<{ data: AdminService }>(`/api/admin/services/${id}`, {
    method: "PATCH",
    token,
    body: input,
  });
}

export function deleteService(token: string, id: number) {
  return apiRequest<{ message: string }>(`/api/admin/services/${id}`, {
    method: "DELETE",
    token,
  });
}

export type AdminHomeService = {
  id: number;
  title: string;
  description: string;
  image: string;
  image_alt: string;
  link_url: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type HomeServiceInput = {
  title: string;
  description: string;
  image: string;
  image_alt: string;
  link_url: string;
  sort_order: number;
  is_active: boolean;
};

export function listHomeServices(token: string) {
  return apiRequest<{ data: AdminHomeService[] }>("/api/admin/home-services", { token });
}

export function createHomeService(token: string, input: HomeServiceInput) {
  return apiRequest<{ data: AdminHomeService }>("/api/admin/home-services", {
    method: "POST",
    token,
    body: input,
  });
}

export function updateHomeService(token: string, id: number, input: HomeServiceInput) {
  return apiRequest<{ data: AdminHomeService }>(`/api/admin/home-services/${id}`, {
    method: "PATCH",
    token,
    body: input,
  });
}

export function deleteHomeService(token: string, id: number) {
  return apiRequest<{ message: string }>(`/api/admin/home-services/${id}`, {
    method: "DELETE",
    token,
  });
}

export function reorderHomeServices(token: string, ids: number[]) {
  return apiRequest<{ message: string }>("/api/admin/home-services/order", {
    method: "PATCH",
    token,
    body: { ids },
  });
}

export function listTestimonials(token: string) {
  return apiRequest<{ data: AdminTestimonial[] }>("/api/admin/testimonials", {
    token,
  });
}

export function createTestimonial(token: string, input: TestimonialInput) {
  return apiRequest<{ data: AdminTestimonial }>("/api/admin/testimonials", {
    method: "POST",
    token,
    body: input,
  });
}

export function updateTestimonial(
  token: string,
  id: number,
  input: TestimonialInput,
) {
  return apiRequest<{ data: AdminTestimonial }>(`/api/admin/testimonials/${id}`, {
    method: "PATCH",
    token,
    body: input,
  });
}

export function deleteTestimonial(token: string, id: number) {
  return apiRequest<{ message: string }>(`/api/admin/testimonials/${id}`, {
    method: "DELETE",
    token,
  });
}

export function listCaseStudies(token: string) {
  return apiRequest<{ data: AdminCaseStudy[] }>('/api/admin/case-studies', { token });
}
export function createCaseStudy(token: string, input: CaseStudyInput) {
  return apiRequest<{ data: AdminCaseStudy }>('/api/admin/case-studies', { method: 'POST', token, body: input });
}
export function updateCaseStudy(token: string, id: number, input: CaseStudyInput) {
  return apiRequest<{ data: AdminCaseStudy }>(`/api/admin/case-studies/${id}`, { method: 'PATCH', token, body: input });
}
export function deleteCaseStudy(token: string, id: number) {
  return apiRequest<{ message: string }>(`/api/admin/case-studies/${id}`, { method: 'DELETE', token });
}
export function listBlogPosts(token: string) {
  return apiRequest<{ data: AdminBlogPost[]; meta?: { categories?: string[] } }>('/api/admin/blog', { token });
}
export function createBlogPost(token: string, input: BlogPostInput) {
  return apiRequest<{ data: AdminBlogPost }>('/api/admin/blog', { method: 'POST', token, body: input });
}
export function updateBlogPost(token: string, id: number, input: BlogPostInput) {
  return apiRequest<{ data: AdminBlogPost }>(`/api/admin/blog/${id}`, { method: 'PATCH', token, body: input });
}
export function deleteBlogPost(token: string, id: number) {
  return apiRequest<{ message: string }>(`/api/admin/blog/${id}`, { method: 'DELETE', token });
}
export function listPricingPlans(token: string) {
  return apiRequest<{ data: AdminPricingPlan[] }>("/api/admin/pricing-plans", { token });
}
export function createPricingPlan(token: string, input: PricingPlanInput) {
  return apiRequest<{ data: AdminPricingPlan }>("/api/admin/pricing-plans", {
    method: "POST",
    token,
    body: input,
  });
}
export function updatePricingPlan(token: string, id: number, input: Partial<PricingPlanInput>) {
  return apiRequest<{ data: AdminPricingPlan }>(`/api/admin/pricing-plans/${id}`, {
    method: "PATCH",
    token,
    body: input,
  });
}
export function bulkSetPricingPublished(token: string, ids: number[], isPublished: boolean) {
  return apiRequest<{ data: AdminPricingPlan[] }>("/api/admin/pricing-plans/bulk-publication", {
    method: "PATCH",
    token,
    body: { ids, is_published: isPublished },
  });
}
export function deletePricingPlan(token: string, id: number) {
  return apiRequest<{ message: string }>(`/api/admin/pricing-plans/${id}`, {
    method: "DELETE",
    token,
  });
}
export function getPricingSettings(token: string) {
  return apiRequest<{ data: AdminPricingSettings }>("/api/admin/pricing-settings", { token });
}
export function updatePricingSettings(token: string, input: PricingSettingsInput) {
  return apiRequest<{ data: AdminPricingSettings }>("/api/admin/pricing-settings", {
    method: "PUT",
    token,
    body: input,
  });
}
