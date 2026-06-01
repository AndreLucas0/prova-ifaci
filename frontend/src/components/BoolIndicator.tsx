"use client";

interface BoolIndicatorProps {
  label: string;
  value: boolean | null;
  trueLabel?: string;
  falseLabel?: string;
  /** Se true, o estado true é considerado alarme (exibe vermelho) */
  alarmOnTrue?: boolean;
  /** Se true, o estado false é o positivo (verde) em vez do true */
  okOnFalse?: boolean;
}

export default function BoolIndicator({
  label,
  value,
  trueLabel = "ATIVO",
  falseLabel = "INATIVO",
  alarmOnTrue = false,
  okOnFalse = false,
}: BoolIndicatorProps) {
  const getColor = () => {
    if (value === null) return "var(--state-neutral)";
    if (okOnFalse) return value ? "var(--state-neutral)" : "var(--state-ok)";
    if (value) return alarmOnTrue ? "var(--state-error)" : "var(--state-ok)";
    return "var(--state-neutral)";
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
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
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span
          style={{
            display: "inline-block",
            width: 12,
            height: 12,
            borderRadius: "50%",
            background: getColor(),
            flexShrink: 0,
          }}
          aria-hidden="true"
        />
        <span
          style={{
            fontSize: "var(--font-value)",
            fontWeight: 700,
            color: getColor(),
            lineHeight: 1,
          }}
        >
          {value === null ? "—" : value ? trueLabel : falseLabel}
        </span>
      </div>
    </div>
  );
}
