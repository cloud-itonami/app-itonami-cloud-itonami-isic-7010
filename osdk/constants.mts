export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7010" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-701-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.headofficeoversight" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7010" as const;
export const ONTOLOGY_DISPLAY_NAME = "Head Office Oversight Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7010 head-office operations covering unit intake, transfer-pricing assessment, group budget allocation, and governance oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/head-office-oversight-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "UnitIntake": "entityId",
  "TransferPricingAssessment": "entityId",
  "GroupBudgetAllocation": "entityId",
  "GovernanceOversight": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-unit-intake": {
    "objectType": "UnitIntake",
    "primaryKey": "entityId"
  },
  "run-transfer-pricing-assessment": {
    "objectType": "TransferPricingAssessment",
    "primaryKey": "entityId"
  },
  "finalize-group-budget-allocation": {
    "objectType": "GroupBudgetAllocation",
    "primaryKey": "entityId"
  },
  "issue-governance-oversight": {
    "objectType": "GovernanceOversight",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
