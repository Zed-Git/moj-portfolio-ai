import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";

const SITE_URL = "https://www.mdzdravko.com";

const STATIC_PATHS = ["/"] as const;

async function fetchProjectPaths(): Promise<string[]> {
  const url = process.env.VITE_SUPABASE_URL?.trim();
  const key = process.env.VITE_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return [];

  try {
    const supabase = createClient(url, key);
    const { data, error } = await supabase
      .from("projects")
      .select("id")
      .order("id", { ascending: true });
    if (error || !data?.length) return [];
    return data.map((row) => `/project/${row.id}`);
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const projectPaths = await fetchProjectPaths();
  const paths = [...STATIC_PATHS, ...projectPaths];

  return paths.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
  }));
}