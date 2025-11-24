import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "seu-secret-key-super-seguro-aqui-mude-em-producao",
);

const TICKETS_FILE = path.join(process.cwd(), "data", "tickets.json");

async function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), "data");
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

async function readTickets() {
  try {
    await ensureDataDirectory();
    const data = await fs.readFile(TICKETS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveTickets(tickets: any[]) {
  await ensureDataDirectory();
  await fs.writeFile(TICKETS_FILE, JSON.stringify(tickets, null, 2), "utf-8");
}

export async function POST(request: Request) {
  try {
    // Verificar autenticação
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token");

    if (!token) {
      return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    }

    const { payload } = await jwtVerify(token.value, JWT_SECRET);

    const body = await request.json();
    const { subject, category, priority, description } = body;

    // Validações
    if (!subject || !category || !description) {
      return NextResponse.json(
        { error: "Todos os campos obrigatórios devem ser preenchidos" },
        { status: 400 },
      );
    }

    // Ler tickets existentes
    const tickets = await readTickets();

    // Criar novo ticket
    const newTicket = {
      id: Date.now().toString(),
      ticketNumber: `#${Date.now().toString().slice(-8)}`,
      userId: payload.userId,
      userEmail: payload.email,
      subject,
      category,
      priority: priority || "medium",
      description,
      status: "open",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Adicionar e salvar
    tickets.push(newTicket);
    await saveTickets(tickets);

    return NextResponse.json(
      {
        message: "Chamado criado com sucesso",
        ticket: newTicket,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro ao criar chamado:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}
