const API_BASE = "https://api.github.com";

const buildHeaders = () => {
  const headers = {
    Accept: "application/vnd.github+json",
  };

  const token = process.env.REACT_APP_GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

const requestJson = async (path) => {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: buildHeaders(),
    });

    if (!response.ok) {
      let message = `GitHub API error (${response.status})`;
      try {
        const body = await response.json();
        if (body && body.message) {
          message = body.message;
        }
      } catch (parseError) {
        // Ignore JSON parse errors for non-JSON responses.
      }

      const error = new Error(message);
      error.status = response.status;
      throw error;
    }

    return response.json();
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Network error: failed to reach GitHub API. Check internet, firewall, or proxy settings."
      );
    }
    throw error;
  }
};

export const fetchUser = (username) =>
  requestJson(`/users/${encodeURIComponent(username)}`);

export const fetchRepos = (username) =>
  requestJson(`/users/${encodeURIComponent(username)}/repos`);
