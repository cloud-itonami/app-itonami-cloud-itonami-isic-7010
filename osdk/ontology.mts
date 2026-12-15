import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7010 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objUnitIntake = defineObject({
  apiName: "UnitIntake",
  displayName: "Unit Intake Record",
  pluralDisplayName: "Unit Intake Records",
  description: "A registered business unit submitted for head-office consolidation and oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitCode: str(),
    jurisdiction: str(),
    intakeTimestamp: ts(),
    activeFlag: bool(),
    headcount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTransferPricingAssessment = defineObject({
  apiName: "TransferPricingAssessment",
  displayName: "Transfer Pricing Assessment",
  pluralDisplayName: "Transfer Pricing Assessments",
  description: "Per-jurisdiction regulatory assessment of inter-unit transfer pricing and group reporting compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentCode: str(),
    jurisdiction: str(),
    armLengthMargin: dbl(),
    complianceStatus: str(),
    assessmentTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGroupBudgetAllocation = defineObject({
  apiName: "GroupBudgetAllocation",
  displayName: "Group Budget Allocation",
  pluralDisplayName: "Group Budget Allocations",
  description: "Finalized budget and policy allocation across group entities for a fiscal period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fiscalPeriod: str(),
    totalAllocation: dbl(),
    policyVersion: str(),
    finalizedFlag: bool(),
    allocationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceOversight = defineObject({
  apiName: "GovernanceOversight",
  displayName: "Governance Oversight Record",
  pluralDisplayName: "Governance Oversight Records",
  description: "Group-level oversight decision or directive issued by the head-office governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    oversightCode: str(),
    directiveType: str(),
    issuedTimestamp: ts(),
    escalationLevel: int(),
    bindingFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable audit trail entry recording state transitions and actions within the head-office pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    eventType: str(),
    eventTimestamp: ts(),
    actorIdentity: str(),
    verifiedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitHasAssessment = defineLink({
  apiName: "unitHasAssessment",
  one: {
    object: objUnitIntake,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransferPricingAssessment,
    metadata: {
      apiName: "unitRecord",
      displayName: "unitRecord",
      pluralDisplayName: "unitRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentFeedsAllocation = defineLink({
  apiName: "assessmentFeedsAllocation",
  one: {
    object: objTransferPricingAssessment,
    metadata: {
      apiName: "allocationRecords",
      displayName: "allocationRecords",
      pluralDisplayName: "allocationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroupBudgetAllocation,
    metadata: {
      apiName: "assessmentRecord",
      displayName: "assessmentRecord",
      pluralDisplayName: "assessmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAllocationReviewedByOversight = defineLink({
  apiName: "allocationReviewedByOversight",
  one: {
    object: objGroupBudgetAllocation,
    metadata: {
      apiName: "oversightRecords",
      displayName: "oversightRecords",
      pluralDisplayName: "oversightRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceOversight,
    metadata: {
      apiName: "allocationRecord",
      displayName: "allocationRecord",
      pluralDisplayName: "allocationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOversightTriggersAudit = defineLink({
  apiName: "oversightTriggersAudit",
  one: {
    object: objGovernanceOversight,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "oversightRecord",
      displayName: "oversightRecord",
      pluralDisplayName: "oversightRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitTriggersAudit = defineLink({
  apiName: "unitTriggersAudit",
  one: {
    object: objUnitIntake,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "unitRecord",
      displayName: "unitRecord",
      pluralDisplayName: "unitRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterUnitIntake = defineCreateObjectAction({
  objectType: objUnitIntake,
  apiName: "register-unit-intake",
  displayName: "Register Unit Intake",
  description: "Creates a new unit intake record and initiates the consolidation pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unitCode: reqStr(),
    jurisdiction: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunTransferPricingAssessment = defineCreateObjectAction({
  objectType: objTransferPricingAssessment,
  apiName: "run-transfer-pricing-assessment",
  displayName: "Run Transfer Pricing Assessment",
  description: "Executes the per-jurisdiction transfer-pricing regulatory assessment for a unit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentCode: reqStr(),
    jurisdiction: reqStr(),
    armLengthMargin: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeGroupBudgetAllocation = defineCreateObjectAction({
  objectType: objGroupBudgetAllocation,
  apiName: "finalize-group-budget-allocation",
  displayName: "Finalize Group Budget Allocation",
  description: "Locks and finalizes the group budget allocation for the specified fiscal period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fiscalPeriod: reqStr(),
    totalAllocation: reqDbl(),
    policyVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceOversight = defineCreateObjectAction({
  objectType: objGovernanceOversight,
  apiName: "issue-governance-oversight",
  displayName: "Issue Governance Oversight",
  description: "Issues a binding or advisory oversight directive from the head-office governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    oversightCode: reqStr(),
    directiveType: reqStr(),
    issuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the audit ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
