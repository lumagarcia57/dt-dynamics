import DigitalTwin from "@/components/digital-twin";
import SensorCard from "@/components/sensor-card";

export default function Home() {
  return (
    <main>
      <title>Dashboard | DT Dynamics</title>
      <h2 className="font-semibold text-2xl">Sensores</h2>
      <div className="flex gap-4 mb-6 mt-2 flex-wrap">
        <SensorCard
          displayValue="22.5°C"
          percentage={0.3}
          title="Temperatura Média"
        />
        <SensorCard displayValue="47%" percentage={0.47} title="Umidade" />
        <SensorCard
          displayValue="3.1 bar"
          percentage={0.53}
          title="Pressão Hidráulica"
        />
        <SensorCard
          displayValue="75%"
          percentage={0.75}
          title="Desempenho Elétrico (Ala A)"
        />
        <SensorCard
          displayValue="85%"
          percentage={0.85}
          title="Desempenho Elétrico (Ala B)"
        />
      </div>
      <h1 className="font-semibold text-2xl mb-2">
        Gêmeo Digital: Edifício Residencial (Demo)
      </h1>
      <DigitalTwin />
    </main>
  );
}
