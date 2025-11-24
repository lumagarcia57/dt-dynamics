"use client";

import { ServiceOrder } from "@/@types/types";
import {
  AlertCircle,
  Calendar,
  CheckSquare,
  ClipboardList,
  Eye,
  MapPin,
  Play,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function OrderList({
  status,
  title,
}: {
  status: "pending" | "in_progress" | "completed" | "all";
  title: string;
}) {
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<ServiceOrder | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createForm, setCreateForm] = useState({
    title: "",
    description: "",
    location: "",
    component: "",
    priority: "medium" as "low" | "medium" | "high",
  });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const components = [
    "LAJE_0",
    "LAJE_1",
    "LAJE_2",
    "PILAR_0_0",
    "PILAR_0_1",
    "PILAR_0_2",
    "PILAR_0_3",
    "PILAR_1_0",
    "PILAR_1_1",
    "PILAR_1_2",
    "PILAR_1_3",
    "PILAR_2_0",
    "PILAR_2_1",
    "PILAR_2_2",
    "PILAR_2_3",
    "DUTO_HVAC_ANDAR_1",
    "REDE_HIDRAULICA_ANDAR_1",
    "DUTO_ELETRICO_ANDAR_2_ALAB",
  ];

  const fetchOrders = async () => {
    try {
      const response = await fetch(`/api/service-orders?status=${status}`);
      const data = await response.json();
      console.log(data);
      setOrders(data.orders || []);
    } catch (error) {
      console.error("Erro ao buscar ordens:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (
    orderId: string,
    newStatus: "pending" | "in_progress" | "completed",
  ) => {
    try {
      const response = await fetch(`/api/service-orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        fetchOrders(); // Recarregar lista
      }
    } catch (error) {
      console.error("Erro ao atualizar ordem:", error);
    }
  };

  const deleteOrder = async (orderId: string) => {
    if (!confirm("Tem certeza que deseja excluir esta ordem?")) return;

    try {
      const response = await fetch(`/api/service-orders/${orderId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchOrders();
      }
    } catch (error) {
      console.error("Erro ao deletar ordem:", error);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50 border-red-200";
      case "medium":
        return "text-orange-600 bg-orange-50 border-orange-200";
      case "low":
        return "text-green-600 bg-green-50 border-green-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "Alta";
      case "medium":
        return "Média";
      case "low":
        return "Baixa";
      default:
        return priority;
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPriority =
      priorityFilter === "all" || order.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!createForm.title || !createForm.description || !createForm.location) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setCreating(true);

    try {
      const response = await fetch("/api/service-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createForm),
      });

      if (response.ok) {
        setShowCreateModal(false);
        setCreateForm({
          title: "",
          description: "",
          location: "",
          component: "",
          priority: "medium",
        });
        fetchOrders(); // Recarregar lista
      } else {
        const data = await response.json();
        alert(data.error || "Erro ao criar ordem");
      }
    } catch (error) {
      console.error("Erro ao criar ordem:", error);
      alert("Erro ao criar ordem. Tente novamente.");
    } finally {
      setCreating(false);
    }
  };

  const handleCreateFormChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setCreateForm({
      ...createForm,
      [e.target.name]: e.target.value,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Carregando ordens...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <ClipboardList className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
                <p className="text-gray-600 mt-1">
                  {filteredOrders.length}{" "}
                  {filteredOrders.length === 1
                    ? "ordem pendente"
                    : "ordens pendentes"}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2 font-medium text-base/5"
            >
              <Plus className="size-5" />
              Nova Ordem
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por número, título ou local..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Priority Filter */}
          <div className="sm:w-48">
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">Todas Prioridades</option>
              <option value="high">Alta</option>
              <option value="medium">Média</option>
              <option value="low">Baixa</option>
            </select>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <ClipboardList className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhuma ordem encontrada
            </h3>
            <p className="text-gray-600">
              {searchTerm || priorityFilter !== "all"
                ? "Tente ajustar os filtros de busca."
                : "Não há ordens pendentes no momento."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-sm font-semibold text-gray-900">
                        {order.order_number}
                      </span>
                      <span
                        className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(order.priority)}`}
                      >
                        {getPriorityLabel(order.priority)}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {order.title}
                    </h3>

                    <p className="text-gray-600 mb-3 line-clamp-2">
                      {order.description}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {order.location}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {new Date(order.created_at).toLocaleDateString("pt-BR")}
                      </div>
                      {order.component && (
                        <div className="flex items-center gap-1.5">
                          <AlertCircle className="w-4 h-4" />
                          {order.component}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 ml-4">
                    <button
                      onClick={() => {
                        setSelectedOrder(order);
                        setShowDetailsModal(true);
                      }}
                      className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      title="Ver detalhes"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    {order.status === "in_progress" ? (
                      <button
                        onClick={() => updateOrderStatus(order.id, "completed")}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Concluir"
                      >
                        <CheckSquare className="w-5 h-5" />
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          updateOrderStatus(order.id, "in_progress")
                        }
                        disabled={order.status === "completed"}
                        className="p-2 text-green-600 disabled:text-gray-400 hover:bg-green-50 rounded-lg transition-colors"
                        title="Iniciar ordem"
                      >
                        <Play className="w-5 h-5" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteOrder(order.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Excluir ordem"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Detalhes da Ordem
              </h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg font-semibold text-gray-900">
                  {selectedOrder.order_number}
                </span>
                <span
                  className={`px-3 py-1 text-sm font-semibold rounded-full border ${getPriorityColor(selectedOrder.priority)}`}
                >
                  {getPriorityLabel(selectedOrder.priority)}
                </span>
              </div>

              <div className="border-b pb-3">
                <span className="text-sm text-gray-600 font-medium">
                  Título
                </span>
                <p className="text-lg text-gray-900 mt-1">
                  {selectedOrder.title}
                </p>
              </div>

              <div className="border-b pb-3">
                <span className="text-sm text-gray-600 font-medium">
                  Descrição
                </span>
                <p className="text-gray-900 mt-1">
                  {selectedOrder.description}
                </p>
              </div>

              <div className="border-b pb-3">
                <span className="text-sm text-gray-600 font-medium">Local</span>
                <p className="text-gray-900 mt-1">{selectedOrder.location}</p>
              </div>

              {selectedOrder.component && (
                <div className="border-b pb-3">
                  <span className="text-sm text-gray-600 font-medium">
                    Componente
                  </span>
                  <p className="text-gray-900 mt-1">
                    {selectedOrder.component}
                  </p>
                </div>
              )}

              <div className="border-b pb-3">
                <span className="text-sm text-gray-600 font-medium">
                  Criado por
                </span>
                <p className="text-gray-900 mt-1">
                  {selectedOrder.created_by_email}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-600 font-medium">
                    Data de Criação
                  </span>
                  <p className="text-gray-900 mt-1">
                    {new Date(selectedOrder.created_at).toLocaleString("pt-BR")}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-600 font-medium">
                    Última Atualização
                  </span>
                  <p className="text-gray-900 mt-1">
                    {new Date(selectedOrder.updated_at).toLocaleString("pt-BR")}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  updateOrderStatus(selectedOrder.id, "in_progress");
                  setShowDetailsModal(false);
                }}
                className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5" />
                Iniciar Ordem
              </button>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Order Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Nova Ordem de Serviço
              </h2>
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setCreateForm({
                    title: "",
                    description: "",
                    location: "",
                    component: "",
                    priority: "medium",
                  });
                }}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                disabled={creating}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="space-y-5">
              {/* Title */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Título *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={createForm.title}
                  onChange={handleCreateFormChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Ex: Manutenção preventiva do sistema elétrico"
                  required
                  disabled={creating}
                />
              </div>

              {/* Location and Priority */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Local *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={createForm.location}
                    onChange={handleCreateFormChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ex: Eletroduto Ala B"
                    required
                    disabled={creating}
                  />
                </div>

                <div>
                  <label
                    htmlFor="priority"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Prioridade
                  </label>
                  <select
                    id="priority"
                    name="priority"
                    value={createForm.priority}
                    onChange={handleCreateFormChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    disabled={creating}
                  >
                    <option value="low">Baixa</option>
                    <option value="medium">Média</option>
                    <option value="high">Alta</option>
                  </select>
                </div>
              </div>

              {/* Component (optional) */}
              <div>
                <label
                  htmlFor="component"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Componente (opcional)
                </label>
                {/* <input
                  type="text"
                  id="component"
                  name="component"
                  value={createForm.component}
                  onChange={handleCreateFormChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Ex: DUTO_ELETRICO_ANDAR_2_ALAB"
                  disabled={creating}
                /> */}
                <select
                  id="component"
                  name="component"
                  value={createForm.component}
                  onChange={handleCreateFormChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option>--- Selecione uma opção ---</option>
                  {components.map((c) => (
                    <option value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Descrição *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={createForm.description}
                  onChange={handleCreateFormChange}
                  rows={5}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  placeholder="Descreva detalhadamente o serviço a ser realizado..."
                  required
                  disabled={creating}
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={creating}
                  className="flex-1 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {creating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Criando...
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      Criar Ordem
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false);
                    setCreateForm({
                      title: "",
                      description: "",
                      location: "",
                      component: "",
                      priority: "medium",
                    });
                  }}
                  className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                  disabled={creating}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
