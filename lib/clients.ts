import portfolio from "./official-clients.json";
export const clientSectors = portfolio.sectors;
export const clients = portfolio.clients;
export type Client = (typeof clients)[number];
export function clientName(client: Client) {
  return (
    client.name ||
    `${clientSectors.find((s) => s.id === client.sector)?.name || "Client"} portfolio`
  );
}
