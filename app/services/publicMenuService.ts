import type { BaseApiResponse } from "@/types/globalTypes";
import type { PublicMenuResponse } from "@/types/dataType/publicMenuType";

export const usePublicMenuService = () => {
  async function fetchMenu(
    slug: string,
  ): Promise<BaseApiResponse<PublicMenuResponse | null>> {
    const encodedSlug = encodeURIComponent(slug);

    const res = await $fetch<BaseApiResponse<PublicMenuResponse | null>>(
      `/api/public/menu/${encodedSlug}`,
    );

    return res;
  }

  return {
    fetchMenu,
  };
};
