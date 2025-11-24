"use client";

import { AlertCircle, Eye, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function DigitalTwin() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showOSModal, setShowOSModal] = useState(false);
  const [showComponentModal, setShowComponentModal] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState<any>(null);
  const [components, setComponents] = useState<any[]>([]);
  const sceneRef = useRef<any>(null);
  const highlightMaterialRef = useRef<any>(null);
  const previouslyHighlightedRef = useRef<any>(null);
  const router = useRouter();

  useEffect(() => {
    // Importar Three.js dinamicamente (apenas no cliente)
    import("three").then((THREE) => {
      import("three/examples/jsm/controls/OrbitControls.js").then(
        ({ OrbitControls }) => {
          initThreeJS(THREE, OrbitControls);
        },
      );
    });

    // Mostrar alerta após 5 segundos
    const timer = setTimeout(() => {
      setShowAlertModal(true);
    }, 5000);

    return () => {
      clearTimeout(timer);
      // Limpar Three.js ao desmontar
      if (sceneRef.current) {
        sceneRef.current.dispose();
      }
    };
  }, []);

  function initThreeJS(THREE: any, OrbitControls: any) {
    if (!containerRef.current) return;

    const container = containerRef.current;
    container.innerHTML = "";

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1c1c1c);

    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000,
    );
    camera.position.set(10, 10, 15);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 4, 0);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);

    // Criar componentes do prédio
    const buildingComponents: any[] = [];
    const building = new THREE.Group();
    scene.add(building);

    // Materiais
    const floorMaterial = new THREE.MeshBasicMaterial({
      color: 0x007bff,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const pillarMaterial = new THREE.MeshBasicMaterial({
      color: 0xecf0f1,
      wireframe: true,
      opacity: 0.3,
      transparent: true,
    });
    const hvacMaterial = new THREE.MeshBasicMaterial({
      color: 0xaaaaaa,
      wireframe: true,
      opacity: 0.8,
      transparent: true,
    });
    const plumbingMaterial = new THREE.MeshBasicMaterial({
      color: 0x0000ff,
      wireframe: true,
      opacity: 0.8,
      transparent: true,
    });
    const electricalMaterial = new THREE.MeshBasicMaterial({
      color: 0xffa500,
      wireframe: true,
      opacity: 0.8,
      transparent: true,
    });
    const highlightMaterial = new THREE.MeshBasicMaterial({
      color: 0xffff00,
      wireframe: false,
      transparent: true,
      opacity: 0.7,
    });
    highlightMaterialRef.current = highlightMaterial;

    const numFloors = 3;
    const floorHeight = 4;
    const buildingWidth = 8;
    const buildingDepth = 8;
    const pillarSize = 0.5;

    // === ESTRUTURA: Lajes e Pilares ===
    for (let i = 0; i < numFloors; i++) {
      const currentFloorY = i * floorHeight;

      // Laje
      const floorGeometry = new THREE.BoxGeometry(
        buildingWidth,
        0.2,
        buildingDepth,
      );
      const floor = new THREE.Mesh(floorGeometry, floorMaterial.clone());
      floor.position.set(0, currentFloorY, 0);
      floor.name = `LAJE_${i}`;
      floor.userData = {
        originalMaterial: floor.material,
        details: {
          descricao: `Laje de Concreto (Andar ${i})`,
          tamanho: `${buildingWidth} x 0.2 x ${buildingDepth}`,
          capacidade: "500 kg/m²",
          propriedade: "Retenção de Calor: 1.8 W/m²K",
        },
      };
      building.add(floor);
      buildingComponents.push(floor);

      // Pilares
      const pillarGeometry = new THREE.BoxGeometry(
        pillarSize,
        floorHeight,
        pillarSize,
      );
      const pillarY = currentFloorY + floorHeight / 2;
      const pillarPositions = [
        {
          x: buildingWidth / 2 - pillarSize,
          z: buildingDepth / 2 - pillarSize,
        },
        {
          x: -(buildingWidth / 2) + pillarSize,
          z: buildingDepth / 2 - pillarSize,
        },
        {
          x: buildingWidth / 2 - pillarSize,
          z: -(buildingDepth / 2) + pillarSize,
        },
        {
          x: -(buildingWidth / 2) + pillarSize,
          z: -(buildingDepth / 2) + pillarSize,
        },
      ];

      pillarPositions.forEach((pos, pIndex) => {
        const pillar = new THREE.Mesh(pillarGeometry, pillarMaterial.clone());
        pillar.position.set(pos.x, pillarY, pos.z);
        pillar.name = `PILAR_${i}_${pIndex}`;
        pillar.userData = {
          originalMaterial: pillar.material,
          details: {
            descricao: `Pilar de Concreto Armado (Andar ${i})`,
            tamanho: `${pillarSize} x ${floorHeight} x ${pillarSize}`,
            capacidade: "2000 kN",
            propriedade: "Resistência Fogo: R90",
          },
        };
        building.add(pillar);
        buildingComponents.push(pillar);
      });
    }

    // === INSTALAÇÃO 1: Duto de HVAC (Caixa reta) ===
    const hvacDuct = new THREE.Mesh(
      new THREE.BoxGeometry(buildingWidth, 0.5, 0.5),
      hvacMaterial.clone(),
    );
    hvacDuct.position.set(0, 3.5, 2);
    hvacDuct.name = "DUTO_HVAC_ANDAR_1";
    hvacDuct.userData = {
      originalMaterial: hvacDuct.material,
      details: {
        descricao: "Duto principal de Ventilação - Andar 1",
        tamanho: `${buildingWidth} x 0.5 x 0.5`,
        capacidade: "500 CFM",
        propriedade: "Material: Aço Galvanizado",
      },
    };
    building.add(hvacDuct);
    buildingComponents.push(hvacDuct);

    // === INSTALAÇÃO 2: Prumada Hidráulica (Cano com curvas) ===
    const pipePath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(3.5, 0, -3.5), // Início no térreo
      new THREE.Vector3(3.5, 3.8, -3.5), // Sobe até o andar 1
      new THREE.Vector3(3.5, 3.8, -2.5), // Curva de 90 graus
      new THREE.Vector3(0, 3.8, -2.5), // Atravessa até o meio
      new THREE.Vector3(-3.5, 3.8, -2.5), // Vai até a Ala B
    ]);

    const pipeGeometry = new THREE.TubeGeometry(pipePath, 32, 0.15, 8, false);
    const plumbingRiser = new THREE.Mesh(
      pipeGeometry,
      plumbingMaterial.clone(),
    );
    plumbingRiser.name = "REDE_HIDRAULICA_ANDAR_1";
    plumbingRiser.userData = {
      originalMaterial: plumbingRiser.material,
      details: {
        descricao: "Rede de Água Fria (AF-01) - Andar 1",
        tamanho: "Diâmetro 0.3m, Comprimento ~10.5m",
        capacidade: "10 L/s",
        propriedade: "Material: PVC",
      },
    };
    building.add(plumbingRiser);
    buildingComponents.push(plumbingRiser);

    // === INSTALAÇÃO 3: Duto Elétrico (Cano com curvas) ===
    const trayPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.8, 7.5, 3.8), // Canto (Ala B)
      new THREE.Vector3(-3.8, 7.5, 0), // Reto
      new THREE.Vector3(-2, 7.5, 0), // Curva de 90 graus
      new THREE.Vector3(0, 7.5, 0), // Atravessa
      new THREE.Vector3(3.8, 7.5, 0), // Chega na outra ponta
    ]);

    const trayGeometry = new THREE.TubeGeometry(trayPath, 32, 0.2, 8, false);
    const electricalTray = new THREE.Mesh(
      trayGeometry,
      electricalMaterial.clone(),
    );
    electricalTray.name = "DUTO_ELETRICO_ANDAR_2_ALAB";
    electricalTray.userData = {
      originalMaterial: electricalTray.material,
      details: {
        descricao: "Duto principal Elétrico (ED-02)",
        tamanho: "Diâmetro 0.4m, Comprimento ~11.4m",
        capacidade: "150 cabos",
        propriedade: "Material: Alumínio",
      },
    };
    building.add(electricalTray);
    buildingComponents.push(electricalTray);

    // === Sensores ===
    const sensorGeometry = new THREE.SphereGeometry(0.2, 16, 16);
    const sensorMaterialNormal = new THREE.MeshBasicMaterial({
      color: 0xe74c3c,
    });
    const sensorMaterialAlert = new THREE.MeshBasicMaterial({
      color: 0xff0000,
    });

    // Sensores normais
    const sensorsPositions = [
      new THREE.Vector3(0, 0.5, 0), // Térreo
      new THREE.Vector3(3.5, 3.8, -3.3), // Sensor na curva do cano de água
      new THREE.Vector3(0, 3.5, 2.5), // Sensor no duto de HVAC
    ];

    sensorsPositions.forEach((pos) => {
      const sensor = new THREE.Mesh(
        sensorGeometry,
        sensorMaterialNormal.clone(),
      );
      sensor.position.copy(pos);
      building.add(sensor);
    });

    // Sensor de alerta (Ala B) - Posicionado na curva do Duto Elétrico
    const alertSensor = new THREE.Mesh(
      sensorGeometry,
      sensorMaterialAlert.clone(),
    );
    alertSensor.position.set(-2.2, 7.5, 0);
    building.add(alertSensor);

    // Salvar componentes no state
    setComponents(buildingComponents);

    // Animação
    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (alertSensor) {
        const pulse = (Math.sin(elapsedTime * 5) + 1) / 2;
        const scale = 1 + pulse * 0.8;
        alertSensor.scale.set(scale, scale, scale);
      }

      controls.update();
      renderer.render(scene, camera);
    }

    // Resize
    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    animate();

    // Salvar referência para cleanup
    sceneRef.current = {
      dispose: () => {
        window.removeEventListener("resize", handleResize);
        renderer.dispose();
        scene.clear();
      },
    };
  }

  const handleCreateOS = async () => {
    try {
      const response = await fetch("/api/service-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Desempenho Elétrico Comprometido",
          description:
            "O eletroduto da Ala B está operando em 82% da capacidade. Inspeção recomendada para evitar sobrecarga.",
          location: "Eletroduto Ala B - Andar 2",
          component: "DUTO_ELETRICO_ANDAR_2_ALAB",
          priority: "high",
        }),
      });

      if (response.ok) {
        setShowAlertModal(false);
        router.push("/orders/pending");
      }
    } catch (error) {
      console.error("Erro ao criar OS:", error);
    }
  };

  const handleComponentClick = (component: any) => {
    // Reset highlight anterior
    if (previouslyHighlightedRef.current) {
      previouslyHighlightedRef.current.material =
        previouslyHighlightedRef.current.userData.originalMaterial;
    }

    // Aplicar novo highlight
    component.userData.highlightedMaterial = component.material;
    component.material = highlightMaterialRef.current;
    previouslyHighlightedRef.current = component;

    setSelectedComponent(component);
  };

  const resetHighlight = () => {
    if (previouslyHighlightedRef.current) {
      previouslyHighlightedRef.current.material =
        previouslyHighlightedRef.current.userData.originalMaterial;
      previouslyHighlightedRef.current = null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Sidebar com dashboard */}
      <aside className="w-72 min-w-52 bg-primary-800 border-r border-gray-700 p-6 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Modelo 3D</h1>
          <p className="text-gray-400 text-sm">Edifício com Instalações</p>
        </div>

        {/* Cards de status */}
        <div className="space-y-4 mb-8">
          <div className="bg-primary-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 text-sm">Temperatura</span>
              <span className="text-green-400 text-xs font-semibold">
                NORMAL
              </span>
            </div>
            <p className="text-2xl font-bold text-white">22.8°C</p>
          </div>

          <div className="bg-primary-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 text-sm">Vazão Hidráulica</span>
              <span className="text-green-400 text-xs font-semibold">
                NORMAL
              </span>
            </div>
            <p className="text-2xl font-bold text-white">10 L/s</p>
          </div>

          <div className="bg-primary-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 text-sm">HVAC</span>
              <span className="text-green-400 text-xs font-semibold">
                NORMAL
              </span>
            </div>
            <p className="text-2xl font-bold text-white">500 CFM</p>
          </div>

          <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 text-sm">Duto Elétrico</span>
              <span className="text-red-400 text-xs font-semibold">
                ATENÇÃO
              </span>
            </div>
            <p className="text-2xl font-bold text-white">85%</p>
          </div>
        </div>

        {/* Botões de ação */}
        <div className="space-y-3">
          <button
            onClick={() => setShowComponentModal(true)}
            className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg transition-colors"
          >
            <Eye className="w-5 h-5" />
            Ver Componentes
          </button>
        </div>
      </aside>

      {/* Área do Three.js */}
      <main className="flex-1 relative">
        <div ref={containerRef} className="w-full h-full" />
      </main>

      {/* Modal de Alerta */}
      {showAlertModal && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Alerta de Sistema
                </h2>
                <p className="text-sm text-gray-600">Atenção necessária</p>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-800 font-medium mb-2">
                Capacidade do Duto Elétrico Comprometida
              </p>
              <p className="text-red-700 text-sm">
                O duto elétrico da Ala B está operando em 85% da capacidade.
                Inspeção recomendada.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowAlertModal(false)}
                className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Ver Depois
              </button>
              <button
                onClick={handleCreateOS}
                className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Criar O.S.
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de O.S. */}
      {showOSModal && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Ordem de Serviço Criada
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between py-3 border-b">
                <span className="text-gray-600">Número da O.S.</span>
                <span className="font-semibold">
                  OS-{Date.now().toString().slice(-6)}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b">
                <span className="text-gray-600">Data/Hora</span>
                <span className="font-semibold">
                  {new Date().toLocaleString("pt-BR")}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b">
                <span className="text-gray-600">Local</span>
                <span className="font-semibold">Duto Elétrico Ala B</span>
              </div>
              <div className="flex justify-between py-3 border-b">
                <span className="text-gray-600">Prioridade</span>
                <span className="font-semibold text-orange-600">Média</span>
              </div>
            </div>

            <button
              onClick={() => setShowOSModal(false)}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {/* Modal de Componentes */}
      {showComponentModal && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[80vh] flex overflow-hidden">
            {/* Lista de componentes */}
            <div className="w-1/3 bg-gray-50 border-r overflow-y-auto p-4">
              <h3 className="font-bold text-gray-900 mb-4">Componentes</h3>
              <div className="space-y-2">
                {components.map((component, index) => (
                  <button
                    key={index}
                    onClick={() => handleComponentClick(component)}
                    className={`w-full text-left p-3 rounded-lg transition-colors text-sm ${
                      selectedComponent === component
                        ? "bg-blue-100 text-blue-900 font-medium"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    {component.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Detalhes */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  Detalhes do Componente
                </h3>
                <button
                  onClick={() => {
                    setShowComponentModal(false);
                    setSelectedComponent(null);
                    resetHighlight();
                  }}
                  className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              {selectedComponent ? (
                <div className="space-y-4">
                  <div className="border-b pb-3">
                    <span className="text-sm text-gray-600 font-medium">
                      Descrição
                    </span>
                    <p className="text-lg text-gray-900 mt-1">
                      {selectedComponent.userData.details.descricao}
                    </p>
                  </div>
                  <div className="border-b pb-3">
                    <span className="text-sm text-gray-600 font-medium">
                      Tamanho (m)
                    </span>
                    <p className="text-lg text-gray-900 mt-1">
                      {selectedComponent.userData.details.tamanho}
                    </p>
                  </div>
                  <div className="border-b pb-3">
                    <span className="text-sm text-gray-600 font-medium">
                      Capacidade
                    </span>
                    <p className="text-lg text-gray-900 mt-1">
                      {selectedComponent.userData.details.capacidade}
                    </p>
                  </div>
                  <div className="pb-3">
                    <span className="text-sm text-gray-600 font-medium">
                      Propriedade (Ex.)
                    </span>
                    <p className="text-lg text-gray-900 mt-1">
                      {selectedComponent.userData.details.propriedade}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-center py-12">
                  Selecione um componente para ver os detalhes
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
