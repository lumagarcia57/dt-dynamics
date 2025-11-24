"use client";

import OrderList from "@/components/order-list";

export default function InProgressOrdersPage() {
  return <OrderList status="in_progress" title="Em andamento" />;
}
