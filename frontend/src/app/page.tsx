"use client";

import { useIotData } from "@/hooks/useIotData";
import StatusBadge from "@/components/StatusBadge";
import SensorCard from "@/components/SensorCard";
import SensorDetail from "@/components/SensorDetail";

export default function DashboardPage() {
  const { sensors, selectedSensor, apiOnline, loading, lastUpdated, selectSensor, clearSensor, refresh } =
    useIotData();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg-primary)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Topbar ── */}
      <header
        style={{
          background: "var(--bg-secondary)",
          borderBottom: "1px solid var(--border)",
          padding: "0 24px",
          height: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--text-primary)",
            }}
          >
            HMI Dashboard
          </span>
          <span
            style={{
              width: 1,
              height: 20,
              background: "var(--border)",
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontSize: "var(--font-label)",
              color: "var(--text-label)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Monitoramento de Sensores IoT
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {lastUpdated && (
            <span style={{ fontSize: "var(--font-label)", color: "var(--text-label)" }}>
              Atualizado:{" "}
              {lastUpdated.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </span>
          )}
          <StatusBadge online={apiOnline} />
          <button
            onClick={refresh}
            style={{
              background: "transparent",
              border: "1px solid var(--border)",
              color: "var(--text-secondary)",
              borderRadius: 3,
              padding: "4px 12px",
              fontSize: "var(--font-label)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Atualizar
          </button>
        </div>
      </header>

      {/* ── Corpo ── */}
      <main
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: 0,
          overflow: "hidden",
        }}
      >
        {/* Painel esquerdo — lista de sensores */}
        <div
          style={{
            padding: 24,
            overflowY: "auto",
            borderRight: "1px solid var(--border)",
          }}
        >
          {/* Cabeçalho da seção */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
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
              Sensores Ativos
            </span>
            <span
              style={{
                fontSize: "var(--font-label)",
                color: "var(--text-secondary)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {sensors.length} registro{sensors.length !== 1 ? "s" : ""}
            </span>
          </div>

          {/* Estados de carregamento / vazio / lista */}
          {loading ? (
            <div
              style={{
                color: "var(--text-label)",
                fontSize: "var(--font-label)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "40px 0",
                textAlign: "center",
              }}
            >
              Carregando...
            </div>
          ) : !apiOnline ? (
            <div
              style={{
                color: "var(--state-error)",
                fontSize: "var(--font-label)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "40px 0",
                textAlign: "center",
              }}
            >
              API indisponível — verifique se o servidor está rodando na porta 8080
            </div>
          ) : sensors.length === 0 ? (
            <div
              style={{
                color: "var(--text-label)",
                fontSize: "var(--font-label)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "40px 0",
                textAlign: "center",
              }}
            >
              Nenhum dado — aguardando ingestão pelo Node-RED
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: 12,
              }}
            >
              {sensors.map((sensor) => (
                <SensorCard
                  key={sensor.id}
                  sensor={sensor}
                  selected={selectedSensor?.id === sensor.id}
                  onClick={() => selectSensor(sensor.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Painel direito — detalhe do sensor selecionado */}
        <div
          style={{
            padding: 24,
            overflowY: "auto",
            background: "var(--bg-secondary)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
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
              Detalhe
            </span>
            {selectedSensor && (
              <button
                onClick={clearSensor}
                title="Fechar detalhe"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-label)",
                  cursor: "pointer",
                  fontSize: 16,
                  lineHeight: 1,
                  padding: "2px 4px",
                  borderRadius: 3,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--text-label)";
                }}
              >
                ✕
              </button>
            )}
          </div>

          {selectedSensor ? (
            <SensorDetail sensor={selectedSensor} />
          ) : (
            <div
              style={{
                color: "var(--text-label)",
                fontSize: "var(--font-label)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "40px 0",
                textAlign: "center",
              }}
            >
              Selecione um sensor
            </div>
          )}
        </div>
      </main>

      {/* ── Rodapé de status ── */}
      <footer
        style={{
          background: "var(--bg-secondary)",
          borderTop: "1px solid var(--border)",
          padding: "6px 24px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: "var(--font-label)", color: "var(--text-label)" }}>
          Polling: 3s
        </span>
        <span style={{ fontSize: "var(--font-label)", color: "var(--text-label)" }}>
          Ingestão: Node-RED (POST /newData · PUT /sensor/:id)
        </span>
        <span style={{ fontSize: "var(--font-label)", color: "var(--text-label)" }}>
          Leitura: GET /iot · GET /sensor/:id
        </span>
      </footer>
    </div>
  );
}
