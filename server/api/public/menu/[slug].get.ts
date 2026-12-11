import type { BaseApiResponse } from "~/types/globalTypes";
import type { PublicMenuResponse } from "~/types/dataType/publicMenuType";
import { getBackendApiBase } from  "~~/server/utils/backendApi"

export default defineCachedEventHandler(
  async (event): Promise<BaseApiResponse<PublicMenuResponse | null>> => {
    const slug = getRouterParam(event, "slug");

    if (!slug || typeof slug !== "string" || slug.trim().length === 0) {
      throw createError({
        statusCode: 400,
        statusMessage: "Invalid restaurant slug",
      });
    }

    const backendBase = getBackendApiBase();
    const encodedSlug = encodeURIComponent(slug.trim());

    const response = await $fetch<BaseApiResponse<PublicMenuResponse | null>>(
      `${backendBase}/public/menu/${encodedSlug}`,
    );

    return response;
  },
  {
    maxAge: 300,
    swr: true,
    getKey: (event) => {
      const slug = getRouterParam(event, "slug") ?? "unknown";
      return `public-menu-${slug.trim()}`;
    },
  },
);
