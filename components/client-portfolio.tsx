"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Pause, Play } from "lucide-react";
import { clients, clientSectors, clientName, type Client } from "@/lib/clients";

function ClientLogo({
  client,
  compact = false,
  duplicate = false,
}: {
  client: Client;
  compact?: boolean;
  duplicate?: boolean;
}) {
  return (
    <figure
      className={`client-logo-card${compact ? " client-logo-compact" : ""}`}
      role={duplicate ? undefined : "listitem"}
      aria-hidden={duplicate || undefined}
    >
      <div className="client-logo-image">
        <img
          src={client.src}
          alt={duplicate ? "" : `${clientName(client)} logo`}
          width={client.width}
          height={client.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption>
        {clientName(client)}
        {!compact && (
          <span>{clientSectors.find((s) => s.id === client.sector)?.name}</span>
        )}
      </figcaption>
    </figure>
  );
}
function SectorFilters({
  selected,
  onChange,
}: {
  selected: string;
  onChange: (id: string) => void;
}) {
  return (
    <div
      className="client-sector-filters"
      role="group"
      aria-label="Filter clients by sector"
    >
      {[{ id: "all", name: "All sectors" }, ...clientSectors].map((sector) => (
        <button
          type="button"
          key={sector.id}
          aria-pressed={selected === sector.id}
          onClick={() => onChange(sector.id)}
        >
          {sector.name}
          <span>
            {sector.id === "all"
              ? clients.length
              : clients.filter((c) => c.sector === sector.id).length}
          </span>
        </button>
      ))}
    </div>
  );
}
export function ClientShowcase() {
  const [sector, setSector] = useState("all");
  const [paused, setPaused] = useState(false);
  const filtered = useMemo(
    () => clients.filter((c) => sector === "all" || c.sector === sector),
    [sector],
  );
  const rows =
    sector === "all"
      ? [
          filtered.filter((_, i) => i % 2 === 0),
          filtered.filter((_, i) => i % 2 === 1),
        ]
      : [filtered];
  const selected = clientSectors.find((s) => s.id === sector);
  return (
    <section
      className="client-showcase"
      aria-labelledby="client-showcase-title"
      data-paused={paused}
    >
      <div className="wrap client-showcase-heading">
        <div>
          <p className="eyebrow">OUR CLIENT PORTFOLIO</p>
          <h2 id="client-showcase-title">
            Different industries.
            <br />
            One need for dependable power.
          </h2>
        </div>
        <div>
          <p>
            Corporate, banking, government, pharma, hospitals and education.
            Explore the organisations in Gelsons Power's client portfolio.
          </p>
          <Link prefetch={false} href="/our-clients/">
            View the complete client portfolio
          </Link>
        </div>
      </div>
      <div className="wrap client-showcase-controls">
        <SectorFilters selected={sector} onChange={setSector} />
        <button
          className="client-motion-toggle"
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={
            paused
              ? "Play client logo scrolling"
              : "Pause client logo scrolling"
          }
          aria-pressed={paused}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>
      <p className="wrap client-sector-description" aria-live="polite">
        {selected?.description ||
          "Explore the portfolio by sector, or browse all client organisations."}
      </p>
      <div className="client-marquee" key={sector}>
        {rows.map((originalRow, index) => {
          const row = Array.from(
            { length: Math.max(1, Math.ceil(24 / originalRow.length)) },
            () => originalRow,
          ).flat();
          return (
            <div className="client-marquee-lane" key={index}>
              <div
                className={`client-marquee-track${index ? " reverse" : ""}`}
                style={{ animationDuration: `${row.length * 4}s` }}
              >
                <div
                  className="client-marquee-group"
                  role="list"
                  aria-label={`${selected?.name || "Client"} logos, row ${index + 1}`}
                >
                  {row.map((client, i) => (
                    <ClientLogo
                      compact
                      duplicate={i >= originalRow.length}
                      client={client}
                      key={`${client.id}:${i}`}
                    />
                  ))}
                </div>
                <div className="client-marquee-group" aria-hidden="true">
                  {row.map((client, i) => (
                    <ClientLogo
                      compact
                      duplicate
                      client={client}
                      key={`${client.id}:${i}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
export function ClientDirectory() {
  const [sector, setSector] = useState("all");
  const filtered = clients.filter(
    (c) => sector === "all" || c.sector === sector,
  );
  return (
    <div className="client-directory">
      <SectorFilters selected={sector} onChange={setSector} />
      <p className="client-directory-count" aria-live="polite">
        Showing {filtered.length} client logos
        {sector !== "all"
          ? ` in ${clientSectors.find((s) => s.id === sector)?.name}`
          : " across six sectors"}
        .
      </p>
      <div
        className="client-directory-grid"
        role="list"
        aria-label="Client organisations"
      >
        {filtered.map((client) => (
          <ClientLogo client={client} key={client.id} />
        ))}
      </div>
      <p className="client-portfolio-note">
        Client portfolio published by Gelsons Power. Organisation names and
        logos belong to their respective owners.
      </p>
    </div>
  );
}
