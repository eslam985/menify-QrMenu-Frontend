import type { BaseApiResponse } from "~/types/globalTypes";
import type { PublicRestaurantListItem } from "~/types/dataType/publicMenuType";
import { getBackendApiBase } from "~~/server/utils/backendApi";

export default defineCachedEventHandler(
  async (): Promise<BaseApiResponse<PublicRestaurantListItem[]>> => {
    const backendBase = getBackendApiBase();

    const response = await $fetch<BaseApiResponse<PublicRestaurantListItem[]>>(
      `${backendBase}/public/restaurants`,
    );

    return response;
  },
  {
    maxAge: 300,
    swr: true,
    getKey: () => "public-restaurants-list",
  },
);
