interface AuthInfo {
  userId: string;
  workspaceId: string;
}

export async function authenticate(apiKey: string, apiUrl: string): Promise<AuthInfo> {
  const res = await fetch(`${apiUrl}/auth/me`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });

  if (!res.ok) {
    throw new Error(`Authentication failed: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
