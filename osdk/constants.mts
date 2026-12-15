export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-aut" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.autmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Aut" as const;
export const ONTOLOGY_DISPLAY_NAME = "Austria Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Austria's public-sector market-entry, statute compliance, and regional-culture catalog management under the Itonami autonomous governance framework." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aut-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryProcedure": "entityId",
  "StatuteProvision": "entityId",
  "RegionalCultureItem": "entityId",
  "ComplianceGovernor": "entityId",
  "MarketEntryPhase": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-procedure": {
    "objectType": "MarketEntryProcedure",
    "primaryKey": "entityId"
  },
  "evaluate-compliance": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "register-culture-item": {
    "objectType": "RegionalCultureItem",
    "primaryKey": "entityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "verify-firmenbuch-registration": {
    "objectType": "MarketEntryProcedure",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
