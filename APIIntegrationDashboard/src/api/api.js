import axios from "axios";

const BASE_URL = "https://dummyjson.com";

// FETCH API - GET USERS

export const getUsers = async (search = "", limit = 10, skip = 0) => {

  const params = new URLSearchParams({
    limit,
    skip
  });

  let url;

  if (search.trim()) {

    url = `${BASE_URL}/users/search?q=${encodeURIComponent(search)}&${params}`;

  } else {

    url = `${BASE_URL}/users?${params}`;

  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.status}`);
  }

  return await response.json();

};


// AXIOS - GET POSTS

export const getPosts = async (limit = 10) => {

  const response = await axios.get(`${BASE_URL}/posts`, {
    params: {
      limit: limit,
      skip: 0
    }
  });

  return response.data;

};