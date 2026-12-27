import { serviceGroups } from "@/lib/services";
import { HeaderClient } from "./header-client";

// Passes only menu fields so the full service catalogue stays out of the client bundle.
export function SiteHeader() {
  return (
    <HeaderClient
      groups={serviceGroups.map(({ id, name, blurb, services }) => ({ id, name, blurb, count: services.length }))}
    />
  );
}
