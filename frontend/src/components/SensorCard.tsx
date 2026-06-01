"use client";

import type { SensorData } from "@/types";
import ProcessValue from "./ProcessValue";
import BoolIndicator from "./BoolIndicator";

interface SensorCardProps {
  sensor: SensorData;
  /** Sensor selecionado para destaque */
  selected?: boolean;
  onClick?: () => void;
}

/**
 * Card de sensor — layout de grade fixo, sem animações decorativas.
 * Hierarquia visual clara: ID > valores analógicos > estados discretos.
 */
export default function SensorCard({ sensor, selected, onClick }: SensorCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      aria-pressed={selected}
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${selected ? "var(--text-secondary)" : "var(--border)"}`,
        borderRadius: 4,
        padding: "16px 20px",
        cursor: "pointer",
        outline: "none",
        transition: "border-color 0.1s",
      }}
    >
      {/* Cabeçalho do card */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
          paddingBottom: 10,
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
          SENSOR
        </span>
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "var(--text-primary)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          #{String(sensor.id).padStart(3, "0")}
        </span>
      </div>

      {/* Valores analógicos — grade 2 colunas */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "14px 20px",
          marginBottom: 16,
        }}
      >
        <ProcessValue
          label="Temperatura"
          value={sensor.temperatura}
          unit="°C"
          warnAbove={70}
          critAbove={90}
        />
        <ProcessValue
          label="Pressão"
          value={sensor.pressao}
          unit="bar"
          warnAbove={0.8}
          critAbove={0.95}
        />
        <ProcessValue
          label="Umidade"
          value={sensor.umidade}
          unit="%"
        />
      </div>

      {/* Divisor */}
      <div style={{ borderTop: "1px solid var(--border)", marginBottom: 14 }} />

      {/* Estados discretos — grade 2 colunas */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" }}>
        <BoolIndicator
          label="Presença"
          value={sensor.sensor_presenca}
          trueLabel="DETECTADO"
          falseLabel="LIVRE"
          okOnFalse
        />
        <BoolIndicator
          label="Trava"
          value={sensor.trava_seguranca}
          trueLabel="TRAVADO"
          falseLabel="ABERTO"
          okOnFalse
        />
      </div>
    </div>
  );
}
