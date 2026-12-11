
export const getBackendApiBase = (): string => {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase;

  if (typeof apiBase === "string" && apiBase.startsWith("http")) {
    return apiBase;
  }

  return "https://menify-qr-menu-backend.vercel.app/api";
};
