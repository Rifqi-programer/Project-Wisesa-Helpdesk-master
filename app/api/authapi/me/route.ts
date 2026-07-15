import { NextRequest, NextResponse } from "next/server";

const MOCK_USERS = [
  { id: 1, name: "Teknisi",       email: "teknisi@wisecon.com",  role: "teknisi"  },
  { id: 2, name: "Admin Wisecon", email: "admin@wisecon.com",    role: "admin"    },
  { id: 3, name: "Budi Santoso",  email: "customer@wisecon.com", role: "customer" },
];

export async function GET(req: NextRequest) {
  const auth = req.headers.get("Authorization") ?? "";
  const token = auth.replace("Bearer ", "").trim();

  if (!token)
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });

  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const [idStr, email] = decoded.split(":");
    const user = MOCK_USERS.find((u) => u.id === Number(idStr) && u.email === email);

    if (!user)
      return NextResponse.json({ message: "Unauthorized." }, { status: 401 });

    return NextResponse.json(user);
  } catch {
    return NextResponse.json({ message: "Invalid token." }, { status: 401 });
  }
}
