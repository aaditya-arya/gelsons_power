"use client";
import { useState } from "react";
import { BriefcaseBusiness, Landmark, Building2, Pill, HeartPulse, GraduationCap, LayoutGrid } from "lucide-react";
import { clients, clientSectors, clientName, type Client } from "@/lib/clients";
const sectorIcons = [BriefcaseBusiness, Landmark, Building2, Pill, HeartPulse, GraduationCap];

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
      {!compact && <figcaption>
        {clientName(client)}
        <span>{clientSectors.find((s) => s.id === client.sector)?.name}</span>
      </figcaption>}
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
      {[{ id: "all", name: "All sectors" }, ...clientSectors].map((sector, i) => {
        const Icon = i === 0 ? LayoutGrid : sectorIcons[i - 1];
        return (
        <button
          type="button"
          key={sector.id}
          aria-pressed={selected === sector.id}
          onClick={() => onChange(sector.id)}
        >
          <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
          {sector.name}
          <span>
            {sector.id === "all"
              ? clients.length
              : clients.filter((c) => c.sector === sector.id).length}
          </span>
        </button>
        );
      })}
    </div>
  );
}
export function ClientShowcase() {
  return (
    <section
      className="client-showcase"
      aria-labelledby="client-showcase-title"
    >
      <div className="wrap client-showcase-heading">
        <h2 id="client-showcase-title">Powering businesses across</h2>
      </div>
      <div className="wrap client-sectors-grid">
        {clientSectors.map((sector, index) => {
          const originalRow = clients.filter((client) => client.sector === sector.id);
          const row = Array.from(
            { length: Math.max(1, Math.ceil(6 / originalRow.length)) },
            () => originalRow,
          ).flat();
          return (
            <div className="client-sector-row" data-sector={sector.id} role="region" aria-labelledby={`client-sector-${sector.id}`} key={sector.id}>
              <h3 id={`client-sector-${sector.id}`}>{sector.name}</h3>
              <div className="client-marquee-lane">
              <div
                className={`client-marquee-track${index ? " reverse" : ""}`}
                style={{ animationDuration: `${row.length * 4}s` }}
              >
                <div
                  className="client-marquee-group"
                  role="list"
                  aria-label={`${sector.name} client logos`}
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
