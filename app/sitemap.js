import { seoPages } from "../data/services";
const SITE = "https://www.jjdsindustries.com.au";

const routes = ["/", ...seoPages.map((page) => page.path), "/live-job-library"];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${SITE}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" || route === "/live-job-library" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/live-job-library" ? 0.95 : 0.85,
  }));
}

