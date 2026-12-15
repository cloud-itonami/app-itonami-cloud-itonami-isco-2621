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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2621 under ADR-2608130100 and ADR-0093.",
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

export const objArchivalCollectionItem = defineObject({
  apiName: "ArchivalCollectionItem",
  displayName: "Archival Collection Item",
  pluralDisplayName: "Archival Collection Items",
  description: "A physical item held in the archival collection, tracked from accession through deaccession.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemTitle: str(),
    accessionNumber: str(),
    storageLocationCode: str(),
    accessRestrictionLevel: str(),
    isDeaccessioned: bool(),
    accessionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnvironmentalConditionRecord = defineObject({
  apiName: "EnvironmentalConditionRecord",
  displayName: "Environmental Condition Record",
  pluralDisplayName: "Environmental Condition Records",
  description: "A sensor reading captured by the collection-handling robot for temperature, humidity, or light exposure in a storage area.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sensorZoneCode: str(),
    temperatureCelsius: dbl(),
    relativeHumidityPercent: dbl(),
    lightExposureLux: dbl(),
    isWithinPreservationThreshold: bool(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCataloguingEntry = defineObject({
  apiName: "CataloguingEntry",
  displayName: "Cataloguing Entry",
  pluralDisplayName: "Cataloguing Entrys",
  description: "A descriptive record created or maintained by the archivist for a collection item, following archival description standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    descriptiveTitle: str(),
    creatorStatement: str(),
    dateRangeStart: ts(),
    dateRangeEnd: ts(),
    physicalDescription: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGateDecision = defineObject({
  apiName: "GovernorGateDecision",
  displayName: "Governor Gate Decision",
  pluralDisplayName: "Governor Gate Decisions",
  description: "An approval or denial record issued by the Archival Curatorial Governor for a proposed high-risk or safety-critical action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionProposalId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    riskClassification: str(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotRetrievalTask = defineObject({
  apiName: "RobotRetrievalTask",
  displayName: "Robot Retrieval Task",
  pluralDisplayName: "Robot Retrieval Tasks",
  description: "A dispatched task instructing the collection-handling robot to retrieve or return a physical item from storage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetItemId: str(),
    taskStatus: str(),
    dispatchedByActorId: str(),
    retrievalDurationSeconds: int(),
    dispatchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccessAuditLedgerEntry = defineObject({
  apiName: "AccessAuditLedgerEntry",
  displayName: "Access Audit Ledger Entry",
  pluralDisplayName: "Access Audit Ledger Entrys",
  description: "An immutable ledger record documenting who accessed a collection item and under what authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accessedItemId: str(),
    accessorIdentity: str(),
    authorizationBasis: str(),
    isTamperEvident: bool(),
    accessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasCataloguingEntry = defineLink({
  apiName: "hasCataloguingEntry",
  one: {
    object: objArchivalCollectionItem,
    metadata: {
      apiName: "cataloguingEntries",
      displayName: "cataloguingEntries",
      pluralDisplayName: "cataloguingEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCataloguingEntry,
    metadata: {
      apiName: "collectionItem",
      displayName: "collectionItem",
      pluralDisplayName: "collectionItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonitoredByConditionRecord = defineLink({
  apiName: "monitoredByConditionRecord",
  one: {
    object: objArchivalCollectionItem,
    metadata: {
      apiName: "conditionRecords",
      displayName: "conditionRecords",
      pluralDisplayName: "conditionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnvironmentalConditionRecord,
    metadata: {
      apiName: "collectionItem",
      displayName: "collectionItem",
      pluralDisplayName: "collectionItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGatedByDecision = defineLink({
  apiName: "gatedByDecision",
  one: {
    object: objRobotRetrievalTask,
    metadata: {
      apiName: "gateDecisions",
      displayName: "gateDecisions",
      pluralDisplayName: "gateDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGateDecision,
    metadata: {
      apiName: "retrievalTask",
      displayName: "retrievalTask",
      pluralDisplayName: "retrievalTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoggedInAuditLedger = defineLink({
  apiName: "loggedInAuditLedger",
  one: {
    object: objArchivalCollectionItem,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccessAuditLedgerEntry,
    metadata: {
      apiName: "collectionItem",
      displayName: "collectionItem",
      pluralDisplayName: "collectionItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetedForRetrieval = defineLink({
  apiName: "targetedForRetrieval",
  one: {
    object: objArchivalCollectionItem,
    metadata: {
      apiName: "retrievalTasks",
      displayName: "retrievalTasks",
      pluralDisplayName: "retrievalTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotRetrievalTask,
    metadata: {
      apiName: "collectionItem",
      displayName: "collectionItem",
      pluralDisplayName: "collectionItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAccessionNewItem = defineCreateObjectAction({
  objectType: objArchivalCollectionItem,
  apiName: "accession-new-item",
  displayName: "Accession New Item",
  description: "Register a new physical item into the archival collection, assigning an accession number and initial storage location.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemTitle: reqStr(),
    accessionNumber: reqStr(),
    storageLocationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeaccessionItem = defineCreateObjectAction({
  objectType: objArchivalCollectionItem,
  apiName: "deaccession-item",
  displayName: "Deaccession Item",
  description: "Mark a collection item as deaccessioned. This is a safety-critical action requiring governor gate approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemTitle: reqStr(),
    accessionNumber: reqStr(),
    storageLocationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRetrievalTask = defineCreateObjectAction({
  objectType: objRobotRetrievalTask,
  apiName: "dispatch-retrieval-task",
  displayName: "Dispatch Retrieval Task",
  description: "Dispatch a robot retrieval task to fetch or return a specific collection item from storage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetItemId: reqStr(),
    taskStatus: reqStr(),
    dispatchedByActorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEnvironmentalReading = defineCreateObjectAction({
  objectType: objEnvironmentalConditionRecord,
  apiName: "record-environmental-reading",
  displayName: "Record Environmental Reading",
  description: "Log a new environmental condition reading captured by the collection-handling robot sensor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sensorZoneCode: reqStr(),
    temperatureCelsius: reqDbl(),
    relativeHumidityPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGateDecision = defineCreateObjectAction({
  objectType: objGovernorGateDecision,
  apiName: "approve-gate-decision",
  displayName: "Approve Gate Decision",
  description: "Issue a governor approval for a pending high-risk or safety-critical action proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionProposalId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAccessEvent = defineCreateObjectAction({
  objectType: objAccessAuditLedgerEntry,
  apiName: "log-access-event",
  displayName: "Log Access Event",
  description: "Append a tamper-evident entry to the access audit ledger recording an item access.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accessedItemId: reqStr(),
    accessorIdentity: reqStr(),
    authorizationBasis: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
