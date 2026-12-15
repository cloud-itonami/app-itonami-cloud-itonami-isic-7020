export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7020" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-702-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.managementconsultancyactivities" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7020" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 7020 Management Consultancy Ontology" as const;
export const ONTOLOGY_SUMMARY = "Open Business Blueprint ontology for ISIC Rev.5 7020 management consultancy activities, modelling engagement intake, professional-standards research, conflict screening, and deliverable issuance as a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/management-consultancy-activities-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngagementIntake": "entityId",
  "ProfessionalStandardsFinding": "entityId",
  "ConflictScreening": "entityId",
  "DeliverableIssuance": "entityId",
  "ConsultingPhase": "entityId",
  "GovernanceLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-engagement-intake": {
    "objectType": "EngagementIntake",
    "primaryKey": "entityId"
  },
  "perform-conflict-screening": {
    "objectType": "ConflictScreening",
    "primaryKey": "entityId"
  },
  "assess-professional-standards": {
    "objectType": "ProfessionalStandardsFinding",
    "primaryKey": "entityId"
  },
  "issue-deliverable": {
    "objectType": "DeliverableIssuance",
    "primaryKey": "entityId"
  },
  "record-governance-entry": {
    "objectType": "GovernanceLedgerEntry",
    "primaryKey": "entityId"
  },
  "complete-consulting-phase": {
    "objectType": "ConsultingPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
