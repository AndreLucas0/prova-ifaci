"use client";

interface StatusBadgeProps {
  online: boolean;
}

/**
 * Indicador de conectividade da API.
 * Cor cromática usada exclusivamente para estado — nunca decoração.
 */
export default function StatusBadge({ online }: StatusBadgeProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span
        style={{
          display: "inline-block",
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: online ? "var(--state-ok)" : "var(--state-error)",
          flexShrink: 0,
        }}
        aria-hidden="true"
      />
      <span
        style={{
          fontSize: "var(--font-label)",
          color: online ? "var(--state-ok)" : "var(--state-error)",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {online ? "API ONLINE" : "API OFFLINE"}
      </span>
    </div>
  );
}
