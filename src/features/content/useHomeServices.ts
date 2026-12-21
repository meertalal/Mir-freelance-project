import { useSyncExternalStore } from "react";
import { publicJson } from "../admin/api/client";
import { sharedServices } from "../../data/site.data";

export type HomeService = {
  id: number | string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  link: string;
  sortOrder: number;
  isActive: boolean;
  updatedAt: string;
};

type HomeServiceRow = {
  id: number;
  title: string;
  description: string;
  home_short_text: string | null;
  image: string;
  image_alt: string;
  href: string;
  sort_order: number;
  is_published: boolean;
  show_on_home: boolean;
  updated_at: string;
};

const fallbackHomeServices: HomeService[] = sharedServices.map(
  (service: { id: string; title: string; description: string; shortDescription?: string; icon: unknown; href: string; image: string; imageAlt: string }, index) => ({
    id: service.id,
    title: service.title,
    description: service.description,
    shortDescription: service.shortDescription ?? service.description,
    image: service.image,
    imageAlt: service.imageAlt,
    link: service.href,
    sortOrder: (index + 1) * 10,
    isActive: true,
    updatedAt: new Date().toISOString(),
  }),
);

let homeServices: HomeService[] = fallbackHomeServices;
let homeLoading = true;
let homeStarted = false;
const homeListeners = new Set<() => void>();

function emitHome() {
  homeListeners.forEach((listener) => listener());
}

async function loadHomeServices() {
  homeLoading = true;
  emitHome();

  try {
    const payload = await publicJson<{
      data?: HomeServiceRow[];
    }>("/api/home-services");

    if (payload && Array.isArray(payload.data)) {
      homeServices = payload.data
        .filter((row) => row.show_on_home && row.is_published)
        .map((row) => ({
          id: row.id,
          title: row.title,
          description: row.description,
          shortDescription: row.home_short_text ?? row.description,
          image: row.image,
          imageAlt: row.image_alt,
          link: row.href,
          sortOrder: row.sort_order,
          isActive: row.show_on_home && row.is_published,
          updatedAt: row.updated_at,
        }))
        .sort((a, b) => a.sortOrder - b.sortOrder);
    }
  } catch {
    // Keep the default seed data so the section never breaks.
  } finally {
    homeLoading = false;
    emitHome();
  }
}

function subscribeHome(listener: () => void) {
  homeListeners.add(listener);

  if (!homeStarted) {
    homeStarted = true;
    void loadHomeServices();
  }

  return () => {
    homeListeners.delete(listener);
  };
}

function getHomeServices() {
  return homeServices;
}

function getHomeLoading() {
  return homeLoading;
}

export function useHomeServices(): HomeService[] {
  return useSyncExternalStore(subscribeHome, getHomeServices, () =>
    fallbackHomeServices,
  );
}

export function useHomeServicesLoading(): boolean {
  return useSyncExternalStore(subscribeHome, getHomeLoading, () => true);
}

export function getFallbackHomeServices(): HomeService[] {
  return fallbackHomeServices;
}
