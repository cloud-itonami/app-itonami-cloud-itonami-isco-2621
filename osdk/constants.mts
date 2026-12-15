export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2621" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-262-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.archivalcuratorialisco2621" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2621" as const;
export const ONTOLOGY_DISPLAY_NAME = "Archival Curatorial Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent archivist/curator practice (ISCO-08 2621) where a collection-handling robot retrieves items and senses environmental conditions under a governor-gated actor, maint" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/archival-curatorial-isco-2621-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ArchivalCollectionItem": "entityId",
  "EnvironmentalConditionRecord": "entityId",
  "CataloguingEntry": "entityId",
  "GovernorGateDecision": "entityId",
  "RobotRetrievalTask": "entityId",
  "AccessAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "accession-new-item": {
    "objectType": "ArchivalCollectionItem",
    "primaryKey": "entityId"
  },
  "deaccession-item": {
    "objectType": "ArchivalCollectionItem",
    "primaryKey": "entityId"
  },
  "dispatch-retrieval-task": {
    "objectType": "RobotRetrievalTask",
    "primaryKey": "entityId"
  },
  "record-environmental-reading": {
    "objectType": "EnvironmentalConditionRecord",
    "primaryKey": "entityId"
  },
  "approve-gate-decision": {
    "objectType": "GovernorGateDecision",
    "primaryKey": "entityId"
  },
  "log-access-event": {
    "objectType": "AccessAuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
