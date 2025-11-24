export type ServiceOrder = {
  id: string;
  order_number: string;
  title: string;
  description: string;
  location: string;
  component: string | null;
  priority: "low" | "medium" | "high";
  status: "pending" | "in_progress" | "completed";
  created_by_email: string;
  created_by_user_id: string;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
};
