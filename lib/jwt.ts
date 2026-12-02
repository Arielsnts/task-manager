import "server-only";
import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET || new TextEncoder().encode(JWT_SECRET).length < 32) {
  throw new Error("JWT_SECRET inválido ou não configurado.");
}

const secret = new TextEncoder().encode(JWT_SECRET);

const ISSUER = "task-manager";
const AUDIENCE = "task-manager";

export async function createToken(userId: string): Promise<string> {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setExpirationTime("1d")
    .sign(secret);
}

export async function verifyToken(
  token: string
): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, secret, {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: ["HS256"],
    });

    if (!payload.sub) {
      return null;
    }

    return payload.sub;
  } catch {
    return null;
  }
}