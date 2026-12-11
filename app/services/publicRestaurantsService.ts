import type { BaseApiResponse } from "@/types/globalTypes";
import type { PublicRestaurantListItem } from "@/types/dataType/publicMenuType";

export const usePublicRestaurantsService = () => {
  async function fetchRestaurants(): Promise<
    BaseApiResponse<PublicRestaurantListItem[]>
  > {
    const res = await $fetch<BaseApiResponse<PublicRestaurantListItem[]>>(
      "/api/public/restaurants",
    );

    return res;
  }

  return { fetchRestaurants };
};
