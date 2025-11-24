"use client";

import OrderList from "@/components/order-list";

export default function InProgressOrdersPage() {
  return <OrderList status="completed" title="Concluídas" />;
}
