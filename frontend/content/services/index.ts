import type { Service, ServicePillar } from "@/lib/content/types";
import { PILLARS } from "./pillars";
import { serversStorage } from "./servers-storage";
import { networking } from "./networking";
import { securityAppliances } from "./security-appliances";
import { communication } from "./communication";
import { workstations } from "./workstations";
import { powerDc } from "./power-dc";
import { itDeployment } from "./it-deployment";
import { cyberConsulting } from "./cyber-consulting";
import { cloudMigration } from "./cloud-migration";
import { managedIt } from "./managed-it";
import { disasterRecovery } from "./disaster-recovery";
import { securityOps } from "./security-ops";
import { cloudServices } from "./cloud-services";
import { cyberSoftware } from "./cyber-software";
import { collaboration } from "./collaboration";
import { dataAnalytics } from "./data-analytics";
import { systemIntegration } from "./system-integration";

export { PILLARS };
/** All 17 services. Pillar and order come from each file; the provider sorts them. */
export const SERVICES: Service[] = [
  serversStorage, networking, securityAppliances, communication, workstations, powerDc, itDeployment, cyberConsulting, cloudMigration, managedIt, disasterRecovery, securityOps, cloudServices, cyberSoftware, collaboration, dataAnalytics, systemIntegration,
];
export type { Service, ServicePillar };
