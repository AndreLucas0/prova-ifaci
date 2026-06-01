"use client";

import type { SensorData } from "@/types";
import ProcessValue from "./ProcessValue";
import BoolIndicator from "./BoolIndicator";

interface SensorDetailProps {
  sensor: SensorData;
}

/**
 * Painel de detalhe de um sensor — exibe todos os campos com
 * hierarquia visual clara e sem decoração excessiva.
 */
export default function SensorDetail({ sensor }: SensorDetailProps) {
  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: 4,
        padding: "20px 24px",
      }}
    >
      {/* Cabeçalho */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 12,
          marginBottom: 24,
          paddingBottom: 14,
          borderBottom: "1px solid var(--border)",
        }}
      >
        <span
          style={{
            fontSize: "var(--font-label)",
            color: "var(--text-label)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          DETALHE DO SENSOR
        </span>
        <span
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "var(--text-primary)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          #{String(sensor.id).padStart(3, "0")}
        </span>
      </div>

      {/* Valores analógicos */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "20px 16px",
          marginBottom: 24,
        }}
      >
        <ProcessValue label="Temperatura" value={sensor.temperatura} unit="°C" warnAbove={70} critAbove={90} />
        <ProcessValue label="Pressão"     value={sensor.pressao}     unit="bar" warnAbove={0.8} critAbove={0.95} />
        <ProcessValue label="Umidade"     value={sensor.umidade}     unit="%" />
      </div>

      <div style={{ borderTop: "1px solid var(--border)", marginBottom: 20 }} />

      {/* Estados discretos */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "16px 32px" }}>
        <BoolIndicator label="Sensor de Presença" value={sensor.sensor_presenca} trueLabel="DETECTADO" falseLabel="LIVRE"   okOnFalse />
        <BoolIndicator label="Trava de Segurança" value={sensor.trava_seguranca} trueLabel="TRAVADO"   falseLabel="ABERTO"  okOnFalse />
      </div>
    </div>
  );
}
