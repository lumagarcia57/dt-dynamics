import { ServiceOrder } from "@/@types/types";
import { StorageService } from "@/lib/storage";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "seu-secret-key-super-seguro-aqui-mude-em-producao",
);

// GET - Buscar ordens por status
export async function GET(request: Request) {
  try {
    const cookieStore = cookies();
    const token = (await cookieStore).get("auth-token");

    if (!token) {
      return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    }

    await jwtVerify(token.value, JWT_SECRET);

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const storage = new StorageService();
    const orders = await storage.getServiceOrders(
      cookieStore,
      status ?? undefined,
    );

    return NextResponse.json({ orders: orders });
  } catch (error) {
    console.error("Erro ao buscar ordens:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}

// POST - Criar nova ordem
export async function POST(request: Request) {
  try {
    const cookieStore = cookies();
    const token = (await cookieStore).get("auth-token");

    if (!token) {
      return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    }

    const { payload } = await jwtVerify(token.value, JWT_SECRET);
    const body = await request.json();

    const { title, description, location, priority, component } = body;

    if (!title || !description || !location) {
      return NextResponse.json(
        { error: "Campos obrigatórios: title, description, location" },
        { status: 400 },
      );
    }

    const newOrder: Omit<ServiceOrder, "id"> = {
      order_number: `OS-${Date.now().toString().slice(-6)}`,
      title,
      description,
      location,
      component: component || null,
      priority: priority || "medium",
      status: "pending", // pending, in_progress, completed
      created_by_user_id: payload.userId as string,
      created_by_email: payload.email as string,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      completed_at: null,
    };

    const storage = new StorageService();
    const resp = await storage.createServiceOrder(cookieStore, newOrder);

    return NextResponse.json(
      { message: "Ordem criada com sucesso", order: resp },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro ao criar ordem:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}
