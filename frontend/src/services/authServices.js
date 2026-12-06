
const API_URL = import.meta.env.VITE_API_BASE_URL;

export const syncUserWithBackend = async (auth0User) => {
  const response = await fetch(`${API_URL}/api/users/sync`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      auth0Id: auth0User.sub,
      name: auth0User.name || auth0User.nickname || auth0User.email,
      email: auth0User.email
    })
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "User synchronization failed");
  }

  return data.user;
};
