"use client";

interface ProcessValueProps {
  label: string;
  value: number | null;
  unit: string;
  /** Limiar de alerta — exibe cor de atenção se excedido */
  warnAbove?: number;
  /** Limiar crítico — exibe cor de erro se excedido */
  critAbove?: number;
}

/**
 * Exibe um valor de processo com rótulo e unidade.
 * Cor cromática apenas quando o valor cruza um limiar de alarme.
 */
export default function ProcessValue({
  label,
  value,
  unit,
  warnAbove,
  critAbove,
}: ProcessValueProps) {
  const getColor = () => {
    if (value === null) return "var(--text-secondary)";
    if (critAbove !== undefined && value > critAbove) return "var(--state-error)";
    if (warnAbove !== undefined && value > warnAbove) return "var(--state-warn)";
    return "var(--text-primary)";
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        minWidth: 0,
      }}
    >
      <span
        style={{
          fontSize: "var(--font-label)",
          color: "var(--text-label)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <span
          style={{
            fontSize: "var(--font-value)",
            fontWeight: 700,
            color: getColor(),
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
          }}
        >
          {value !== null ? value.toFixed(2) : "—"}
        </span>
        <span
          style={{
            fontSize: "var(--font-unit)",
            color: "var(--text-secondary)",
          }}
        >
          {unit}
        </span>
      </div>
    </div>
  );
}
