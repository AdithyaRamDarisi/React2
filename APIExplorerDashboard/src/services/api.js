import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com";

// Axios API call
export const getPostsAxios = async (userId) => {
  const response = await axios.get(`${API_URL}/posts`, {
    params: {
      _limit: 12,
      userId: userId || undefined,
    },
  });

  return response.data;
};

// Fetch API call
export const getPostsFetch = async (userId) => {
  const params = new URLSearchParams({
    _limit: 12,
  });

  if (userId) {
    params.append("userId", userId);
  }

  const response = await fetch(`${API_URL}/posts?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  return await response.json();
};