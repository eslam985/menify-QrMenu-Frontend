// server/__sitemap__/urls.ts
import type { BaseApiResponse } from "~/types/globalTypes";
import type { PublicRestaurantListItem } from "~/types/dataType/publicMenuType";
import { getBackendApiBase } from "~~/server/utils/backendApi";

export default defineSitemapEventHandler(async () => {
  try {
    const backendBase = getBackendApiBase();

    const response = await $fetch<BaseApiResponse<PublicRestaurantListItem[]>>(
      `${backendBase}/public/restaurants`,
    );

    if (!response?.success || !Array.isArray(response.data)) {
      return [];
    }

    return response.data.map((restaurant) => ({
      loc: `/menu/${restaurant.slug}`,
      changefreq: "daily" as const,
      priority: 0.9,
      images: restaurant.logo_url
        ? [
            {
              loc: restaurant.logo_url,
              title: restaurant.name,
            },
          ]
        : [],
    }));
  } catch (err) {
    console.error("Sitemap fetch error:", err);
    return [];
  }
});
