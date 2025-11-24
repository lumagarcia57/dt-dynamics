"use client";

import { useState } from "react";
import {
  HelpCircle,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Send,
  CheckCircle,
  Book,
  Mail,
  Phone,
} from "lucide-react";

export default function HelpSupportPage() {
  const [activeTab, setActiveTab] = useState<"faq" | "ticket">("faq");
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(0);
  const [ticketForm, setTicketForm] = useState({
    subject: "",
    category: "",
    priority: "medium",
    description: "",
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const faqs = [
    {
      question: "Como faço login no sistema?",
      answer:
        'Para fazer login, acesse a página inicial e insira seu email e senha cadastrados. Se esqueceu sua senha, clique em "Esqueci minha senha" para recuperá-la por email.',
    },
    {
      question: "Como visualizar os componentes do edifício?",
      answer:
        'Na página do Gêmeo Digital, clique no botão "Ver Componentes" no painel lateral. Você verá uma lista completa de todos os componentes. Clique em qualquer um para destacá-lo na visualização 3D e ver seus detalhes.',
    },
    {
      question: "O que fazer quando recebo um alerta?",
      answer:
        'Quando um alerta aparecer, você pode escolher "Ver Depois" para fechar temporariamente ou "Criar O.S." para gerar uma Ordem de Serviço automaticamente. Recomendamos criar a O.S. imediatamente para prioridades altas.',
    },
    {
      question: "Como interpretar os dados do dashboard?",
      answer:
        'O dashboard mostra métricas em tempo real: Temperatura ambiente, Umidade relativa, Pressão hidráulica e Desempenho elétrico. Status "NORMAL" em verde indica operação dentro dos parâmetros. Status "ATENÇÃO" em vermelho indica necessidade de inspeção.',
    },
    {
      question: "Como navegar na visualização 3D?",
      answer:
        "Use o mouse para interagir: Botão esquerdo + arrastar para rotacionar, scroll para zoom, botão direito + arrastar para mover a câmera. Em dispositivos touch, use gestos de pinça para zoom e arraste com um dedo para rotacionar.",
    },
    {
      question: "Posso exportar os dados do sistema?",
      answer:
        "Atualmente, você pode visualizar e imprimir os dados das Ordens de Serviço. Funcionalidades de exportação em CSV/PDF estão em desenvolvimento e estarão disponíveis em breve.",
    },
    {
      question: "Como alterar minha senha?",
      answer:
        'Acesse "Configurações" no menu lateral, depois clique em "Segurança". Insira sua senha atual e a nova senha duas vezes para confirmação. Clique em "Salvar alterações" para concluir.',
    },
    {
      question: "O sistema funciona offline?",
      answer:
        "O sistema requer conexão com internet para operação completa. Algumas visualizações podem funcionar offline temporariamente, mas dados em tempo real e criação de O.S. necessitam conexão ativa.",
    },
  ];

  const categories = [
    "Problema técnico",
    "Dúvida sobre funcionalidade",
    "Solicitação de recurso",
    "Feedback",
    "Outro",
  ];

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setTicketForm({
      ...ticketForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !ticketForm.subject ||
      !ticketForm.category ||
      !ticketForm.description
    ) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setLoading(true);

    try {
      // Simular envio (substitua por chamada à API real)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setShowSuccess(true);
      setTicketForm({
        subject: "",
        category: "",
        priority: "medium",
        description: "",
      });

      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      alert("Erro ao enviar chamado. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Ajuda & Suporte
              </h1>
              <p className="text-gray-600 mt-1">
                Encontre respostas ou abra um chamado
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("faq")}
            className={`px-6 py-3 font-medium transition-colors relative ${
              activeTab === "faq"
                ? "text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <div className="flex items-center gap-2">
              <Book className="w-5 h-5" />
              Perguntas Frequentes
            </div>
            {activeTab === "faq" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("ticket")}
            className={`px-6 py-3 font-medium transition-colors relative ${
              activeTab === "ticket"
                ? "text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Abrir Chamado
            </div>
            {activeTab === "ticket" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
            )}
          </button>
        </div>

        {/* FAQ Tab */}
        {activeTab === "faq" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* FAQ List */}
            <div className="lg:col-span-2">
              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg border border-gray-200 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-gray-900 pr-4">
                        {faq.question}
                      </span>
                      {expandedFAQ === index ? (
                        <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      )}
                    </button>
                    {expandedFAQ === index && (
                      <div className="px-6 pb-4 pt-2 text-gray-600 leading-relaxed border-t border-gray-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Ainda precisa de ajuda?
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Não encontrou o que procurava? Entre em contato conosco.
                </p>
                <button
                  onClick={() => setActiveTab("ticket")}
                  className="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Abrir Chamado
                </button>
              </div>

              <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Contato Direto
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Email</p>
                      <a
                        href="mailto:suporte@empresa.com"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        suporte@empresa.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Telefone
                      </p>
                      <a
                        href="tel:+551140028922"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        (11) 4002-8922
                      </a>
                    </div>
                  </div>
                  <div className="text-xs text-gray-600 pt-2 border-t border-blue-200">
                    Horário de atendimento:
                    <br />
                    Segunda a Sexta, 8h às 18h
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Ticket Tab */}
        {activeTab === "ticket" && (
          <div className="max-w-3xl mx-auto">
            {showSuccess ? (
              <div className="bg-white rounded-lg border border-green-200 p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Chamado Criado com Sucesso!
                </h3>
                <p className="text-gray-600 mb-2">
                  Seu chamado foi registrado e em breve nossa equipe entrará em
                  contato.
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Número do chamado:{" "}
                  <span className="font-mono font-semibold">
                    #{Date.now().toString().slice(-8)}
                  </span>
                </p>
                <button
                  onClick={() => setShowSuccess(false)}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Abrir Novo Chamado
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitTicket}
                className="bg-white rounded-lg border border-gray-200 p-8"
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Abrir Novo Chamado
                </h2>

                {/* Subject */}
                <div className="mb-6">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Assunto *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={ticketForm.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Ex: Erro ao criar ordem de serviço"
                    required
                  />
                </div>

                {/* Category and Priority */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="category"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Categoria *
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={ticketForm.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      required
                    >
                      <option value="">Selecione uma categoria</option>
                      {categories.map((cat, index) => (
                        <option key={index} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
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
                      value={ticketForm.priority}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    >
                      <option value="low">Baixa</option>
                      <option value="medium">Média</option>
                      <option value="high">Alta</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Descrição *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={ticketForm.description}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Descreva detalhadamente o problema ou solicitação..."
                    required
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Quanto mais detalhes você fornecer, mais rápido poderemos
                    ajudá-lo.
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar Chamado
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
