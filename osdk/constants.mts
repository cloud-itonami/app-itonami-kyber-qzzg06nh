export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kyber-qzzg06nh" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kyber-qzzg06nh-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kyberportalgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKyberQzzg06nh" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kyber Portal Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Kyber business-portal application covering governance descriptors, Kotoba knowledge-graph actors, Cloudflare Worker actors, and Svelte application views across the etzhayyim monorepo" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kyber-portal-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KotodamaDescriptor": "entityId",
  "KotobaActor": "entityId",
  "CloudflareWorkerActor": "entityId",
  "SvelteAppView": "entityId",
  "KyberSubdomain": "entityId",
  "BlueprintDefinition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-kotodama-descriptor": {
    "objectType": "KotodamaDescriptor",
    "primaryKey": "entityId"
  },
  "register-kotoba-actor": {
    "objectType": "KotobaActor",
    "primaryKey": "entityId"
  },
  "provision-worker-actor": {
    "objectType": "CloudflareWorkerActor",
    "primaryKey": "entityId"
  },
  "validate-svelte-view": {
    "objectType": "SvelteAppView",
    "primaryKey": "entityId"
  },
  "deactivate-subdomain": {
    "objectType": "KyberSubdomain",
    "primaryKey": "entityId"
  },
  "reclassify-blueprint": {
    "objectType": "BlueprintDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
