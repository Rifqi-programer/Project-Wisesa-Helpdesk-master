import { NextRequest, NextResponse } from "next/server";

// ── Dummy users (mirrors dbo.Users schema) ─────────────────────────────────
// Password for ALL accounts: Password123!
const MOCK_USERS = [
  { id: 1, name: "Teknisi",        email: "teknisi@wisecon.com",  password: "Password123!", role: "teknisi"  },
  { id: 2, name: "Admin Wisecon",  email: "admin@wisecon.com",    password: "Password123!", role: "admin"    },
  { id: 3, name: "Budi Santoso",   email: "customer@wisecon.com", password: "Password123!", role: "customer" },
];

// Tiny fake token: base64(userId:role)
function makeToken(user: typeof MOCK_USERS[0]) {
  return Buffer.from(`${user.id}:${user.email}:${user.role}`).toString("base64");
}

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email || !password)
    return NextResponse.json({ message: "Email dan password wajib diisi." }, { status: 400 });

  const user = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user)
    return NextResponse.json({ message: "Email atau password salah." }, { status: 401 });

  return NextResponse.json({
    message: "Login berhasil.",
    token: makeToken(user),
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
}
