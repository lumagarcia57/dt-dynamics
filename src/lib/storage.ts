import { ServiceOrder } from "@/@types/types";
import { cookies } from "next/headers";
import { createClient } from "./supabase/server";

type StorageMode = "supabase" | "localStorage";

export class StorageService {
  private mode: StorageMode = "supabase";
  private supabase: unknown = null;

  constructor() {
    // Detectar se Supabase está configurado
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      console.warn("⚠️ Supabase não configurado, usando localStorage");
      this.mode = "localStorage";
    }
  }

  // ========== SERVICE ORDERS ==========

  async getServiceOrders(
    cookieStore: ReturnType<typeof cookies>,
    status?: string,
  ) {
    if (this.mode === "localStorage") {
      return this.getServiceOrdersLocal(status);
    }
    const supabase = createClient(cookieStore);

    try {
      let query = supabase
        .from("service_orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (status && status !== "all") {
        query = query.eq("status", status);
      }

      const { data, error } = await query;

      if (error) throw error;
      return (data as ServiceOrder[]) || [];
    } catch (error) {
      console.error("Erro Supabase, usando localStorage:", error);
      return this.getServiceOrdersLocal(status);
    }
  }

  async createServiceOrder(
    cookieStore: ReturnType<typeof cookies>,
    order: Omit<ServiceOrder, "id">,
  ) {
    if (this.mode === "localStorage") {
      return this.createServiceOrderLocal(order);
    }

    const supabase = createClient(cookieStore);

    try {
      const { data, error } = await supabase
        .from("service_orders")
        .insert([order])
        .select()
        .single();

      if (error) throw error;
      return data as ServiceOrder;
    } catch (error) {
      console.error("Erro Supabase, usando localStorage:", error);
      return this.createServiceOrderLocal(order);
    }
  }

  async updateServiceOrder(
    cookieStore: ReturnType<typeof cookies>,
    id: string,
    updates: ServiceOrder,
  ) {
    if (this.mode === "localStorage") {
      return this.updateServiceOrderLocal(id, updates);
    }

    const supabase = createClient(cookieStore);

    try {
      const updateData: any = {
        ...updates,
        updated_at: new Date().toISOString(),
      };

      // Se mudou para completed, adicionar data
      if (updates.status === "completed") {
        updateData.completed_at = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from("service_orders")
        .update(updateData)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data as ServiceOrder;
    } catch (error) {
      console.error("Erro Supabase, usando localStorage:", error);
      return this.updateServiceOrderLocal(id, updates);
    }
  }

  async deleteServiceOrder(
    cookieStore: ReturnType<typeof cookies>,
    id: string,
  ) {
    if (this.mode === "localStorage") {
      return this.deleteServiceOrderLocal(id);
    }

    const supabase = createClient(cookieStore);

    try {
      const { error } = await supabase
        .from("service_orders")
        .delete()
        .eq("id", id);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error("Erro Supabase, usando localStorage:", error);
      return this.deleteServiceOrderLocal(id);
    }
  }

  // ========== LOCALSTORAGE FALLBACK ==========

  private getServiceOrdersLocal(status?: string) {
    if (typeof window === "undefined") return [];

    const data = localStorage.getItem("service_orders");
    const orders = data ? JSON.parse(data) : [];

    if (status && status !== "all") {
      return orders.filter((o: any) => o.status === status);
    }

    return orders;
  }

  private createServiceOrderLocal(order: any) {
    if (typeof window === "undefined") return null;

    const orders = this.getServiceOrdersLocal();
    const newOrder = {
      id: Date.now().toString(),
      order_number: `OS-${Date.now().toString().slice(-6)}`,
      ...order,
      status: "pending",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      completed_at: null,
    };

    orders.push(newOrder);
    localStorage.setItem("service_orders", JSON.stringify(orders));
    return newOrder;
  }

  private updateServiceOrderLocal(id: string, updates: any) {
    if (typeof window === "undefined") return null;

    const orders = this.getServiceOrdersLocal();
    const index = orders.findIndex((o: any) => o.id === id);

    if (index === -1) return null;

    orders[index] = {
      ...orders[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };

    if (updates.status === "completed") {
      orders[index].completed_at = new Date().toISOString();
    }

    localStorage.setItem("service_orders", JSON.stringify(orders));
    return orders[index];
  }

  private deleteServiceOrderLocal(id: string) {
    if (typeof window === "undefined") return false;

    const orders = this.getServiceOrdersLocal();
    const filtered = orders.filter((o: any) => o.id !== id);
    localStorage.setItem("service_orders", JSON.stringify(filtered));
    return true;
  }

  // ========== SUPPORT TICKETS (similar) ==========
  // Implementar métodos análogos para tickets...
}

export const storage = new StorageService();
