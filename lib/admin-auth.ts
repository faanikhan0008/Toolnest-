const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function fromBase64Url(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, char => char.charCodeAt(0));
}

async function sign(value: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be at least 32 characters.");
  }

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(value)
  );

  return toBase64Url(new Uint8Array(signature));
}

export async function createAdminSession() {
  const payload = {
    role: "admin",
    expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
  };

  const data = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const signature = await sign(data);

  return `${data}.${signature}`;
}

export async function verifyAdminSession(token?: string) {
  try {
    if (!token) return false;

    const parts = token.split(".");
    if (parts.length !== 2) return false;

    const [data, signature] = parts;
    const expected = await sign(data);

    const actualBytes = fromBase64Url(signature);
    const expectedBytes = fromBase64Url(expected);

    if (actualBytes.length !== expectedBytes.length) return false;

    let difference = 0;
    for (let i = 0; i < actualBytes.length; i++) {
      difference |= actualBytes[i] ^ expectedBytes[i];
    }

    if (difference !== 0) return false;

    const payload = JSON.parse(
      new TextDecoder().decode(fromBase64Url(data))
    );

    return payload.role === "admin" &&
      typeof payload.expires === "number" &&
      payload.expires > Date.now();
  } catch {
    return false;
  }
}
