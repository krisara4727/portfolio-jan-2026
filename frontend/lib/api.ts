const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export async function sendContactForm(data: {
  name: string;
  email: string;
  message: string;
}) {
  const response = await fetch(`${API_URL}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to send message");
  }

  return response.json();
}

export async function getProjects() {
  const response = await fetch(`${API_URL}/api/projects`);

  if (!response.ok) {
    throw new Error("Failed to fetch projects");
  }

  return response.json();
}

export async function getExperience() {
  const response = await fetch(`${API_URL}/api/experience`);

  if (!response.ok) {
    throw new Error("Failed to fetch experience");
  }

  return response.json();
}
