import { NextRequest, NextResponse } from "next/server";

// In-memory store (resets on server restart — fine for mock mode)
const registeredEmails = new Set<string>([
  "teknisi@wisecon.com",
  "admin@wisecon.com",
  "customer@wisecon.com",
]);

export async function POST(req: NextRequest) {
  const { name, email, password } = await req.json();

  if (!name || !email || !password)
    return NextResponse.json({ message: "Semua field wajib diisi." }, { status: 400 });

  if (registeredEmails.has(email.toLowerCase()))
    return NextResponse.json({ message: "Email sudah terdaftar." }, { status: 409 });

  registeredEmails.add(email.toLowerCase());

  return NextResponse.json({ message: "Registrasi berhasil." }, { status: 201 });
}
