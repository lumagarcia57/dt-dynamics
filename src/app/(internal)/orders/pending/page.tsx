"use client";

import OrderList from "@/components/order-list";

export default function PendingOrdersPage() {
  return <OrderList status="pending" title="Para iniciar" />;
}
