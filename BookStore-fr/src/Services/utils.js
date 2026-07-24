const BASE_URL = "http://localhost:8080";

export const getImageUrl = (url) => {
  if (!url) return "https://via.placeholder.com/150";
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  return `${BASE_URL}/api/files/${url}`;
};