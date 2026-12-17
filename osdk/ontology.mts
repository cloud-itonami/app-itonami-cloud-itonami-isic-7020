import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objEngagementIntake = defineObject({
  apiName: "EngagementIntake",
  displayName: "Engagement Intake",
  pluralDisplayName: "Engagement Intakes",
  description: "Represents a new management-consultancy engagement request submitted by a prospective actor organisation, capturing scope, industry, and initial requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organisationName: str(),
    industryCode: str(),
    engagementScope: str(),
    submittedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProfessionalStandardsFinding = defineObject({
  apiName: "ProfessionalStandardsFinding",
  displayName: "Professional Standards Finding",
  pluralDisplayName: "Professional Standards Findings",
  description: "Documents a research finding or compliance assessment against professional standards relevant to a consultancy engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardReference: str(),
    findingSummary: str(),
    riskScore: dbl(),
    assessedAt: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConflictScreening = defineObject({
  apiName: "ConflictScreening",
  displayName: "Conflict of Interest Screening",
  pluralDisplayName: "Conflict of Interest Screenings",
  description: "Records a conflict-of-interest screening performed for an engagement, identifying potential conflicts with existing engagements or stakeholders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningResult: str(),
    conflictCount: int(),
    screenedAt: ts(),
    isCleared: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliverableIssuance = defineObject({
  apiName: "DeliverableIssuance",
  displayName: "Deliverable Issuance",
  pluralDisplayName: "Deliverable Issuances",
  description: "Tracks the issuance of a final deliverable (report, recommendation, analysis) produced during a consultancy engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deliverableType: str(),
    title: str(),
    issuedAt: ts(),
    versionNumber: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsultingPhase = defineObject({
  apiName: "ConsultingPhase",
  displayName: "Consulting Phase",
  pluralDisplayName: "Consulting Phases",
  description: "Represents a discrete phase within a consultancy engagement lifecycle, such as discovery, analysis, recommendation, or implementation support.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedAt: ts(),
    completedAt: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedgerEntry = defineObject({
  apiName: "GovernanceLedgerEntry",
  displayName: "Governance Ledger Entry",
  pluralDisplayName: "Governance Ledger Entrys",
  description: "An immutable audit-ledger entry recording a governance decision, state transition, or compliance event within the consultancy actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorIdentity: str(),
    recordedAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementHasPhase = defineLink({
  apiName: "engagementHasPhase",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsultingPhase,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasStandardsFinding = defineLink({
  apiName: "engagementHasStandardsFinding",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "standardsFindings",
      displayName: "standardsFindings",
      pluralDisplayName: "standardsFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProfessionalStandardsFinding,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasConflictScreening = defineLink({
  apiName: "engagementHasConflictScreening",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "conflictScreenings",
      displayName: "conflictScreenings",
      pluralDisplayName: "conflictScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConflictScreening,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasDeliverable = defineLink({
  apiName: "engagementHasDeliverable",
  one: {
    object: objEngagementIntake,
    metadata: {
      apiName: "deliverables",
      displayName: "deliverables",
      pluralDisplayName: "deliverables",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliverableIssuance,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseHasGovernanceEntry = defineLink({
  apiName: "phaseHasGovernanceEntry",
  one: {
    object: objConsultingPhase,
    metadata: {
      apiName: "governanceEntries",
      displayName: "governanceEntries",
      pluralDisplayName: "governanceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceLedgerEntry,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitEngagementIntake = defineCreateObjectAction({
  objectType: objEngagementIntake,
  apiName: "submit-engagement-intake",
  displayName: "Submit Engagement Intake",
  description: "Creates a new engagement intake record from a prospective actor organisation's request, validating industry code and initial scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organisationName: reqStr(),
    industryCode: reqStr(),
    engagementScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformConflictScreening = defineCreateObjectAction({
  objectType: objConflictScreening,
  apiName: "perform-conflict-screening",
  displayName: "Perform Conflict Screening",
  description: "Initiates a conflict-of-interest screening for an engagement, checking against existing engagements and stakeholder registries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningResult: reqStr(),
    conflictCount: reqInt(),
    screenedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessProfessionalStandards = defineCreateObjectAction({
  objectType: objProfessionalStandardsFinding,
  apiName: "assess-professional-standards",
  displayName: "Assess Professional Standards",
  description: "Records a professional-standards compliance finding against an engagement, assigning a risk score and compliance determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    standardReference: reqStr(),
    findingSummary: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDeliverable = defineCreateObjectAction({
  objectType: objDeliverableIssuance,
  apiName: "issue-deliverable",
  displayName: "Issue Deliverable",
  description: "Issues a final deliverable for an engagement, requiring all prior phases to be completed and conflict screening to be cleared.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deliverableType: reqStr(),
    title: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceEntry = defineCreateObjectAction({
  objectType: objGovernanceLedgerEntry,
  apiName: "record-governance-entry",
  displayName: "Record Governance Entry",
  description: "Appends an immutable audit-ledger entry recording a governance decision or state transition within the consultancy actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    actorIdentity: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteConsultingPhase = defineCreateObjectAction({
  objectType: objConsultingPhase,
  apiName: "complete-consulting-phase",
  displayName: "Complete Consulting Phase",
  description: "Marks a consulting phase as completed, triggering validation that all required deliverables and findings are present.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
