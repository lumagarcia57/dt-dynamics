import { StorageService } from "@/lib/storage";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "seu-secret-key-super-seguro-aqui-mude-em-producao",
);

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const cookieStore = cookies();
    const token = (await cookieStore).get("auth-token");
    const id = (await params).id;

    if (!token) {
      return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    }

    await jwtVerify(token.value, JWT_SECRET);

    const body = await request.json();

    const storage = new StorageService();
    const updatedOrder = await storage.updateServiceOrder(
      cookieStore,
      id,
      body,
    );

    return NextResponse.json({
      message: "Ordem atualizada com sucesso",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Erro ao atualizar ordem:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}

// DELETE - Deletar ordem
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = (await params).id;

  try {
    const cookieStore = cookies();
    const token = (await cookieStore).get("auth-token");

    if (!token) {
      return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
    }

    await jwtVerify(token.value, JWT_SECRET);

    const storage = new StorageService();
    const success = await storage.deleteServiceOrder(cookieStore, id);

    if (!success) throw new Error("Error on delete data");

    return NextResponse.json({ message: "Ordem deletada com sucesso" });
  } catch (error) {
    console.error("Erro ao deletar ordem:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 },
    );
  }
}
