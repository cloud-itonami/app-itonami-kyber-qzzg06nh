import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKotodamaDescriptor = defineObject({
  apiName: "KotodamaDescriptor",
  displayName: "Kotodama Governance Descriptor",
  pluralDisplayName: "Kotodama Governance Descriptors",
  description: "A governance descriptor file (kotodama.jsonld) defining roles, RACI matrices, compliance frameworks, and agent system prompts for a Kyber functional domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainSlug: str(),
    frameworkName: str(),
    roleCount: int(),
    raciMatrixComplete: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKyberActor = defineObject({
  apiName: "KyberActor",
  displayName: "Kyber Knowledge-Graph Actor",
  pluralDisplayName: "Kyber Knowledge-Graph Actors",
  description: "An actor entity within the kotoba/ knowledge-graph that produces entities, events, and reports on AT Protocol PDS records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorType: str(),
    pdsRecordCount: int(),
    firehoseEnabled: bool(),
    lastHeartbeat: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerActor = defineObject({
  apiName: "WorkerActor",
  displayName: "Cloudflare Worker Actor",
  pluralDisplayName: "Cloudflare Worker Actors",
  description: "A Cloudflare Worker actor built on @etzhayyim/kotodama-host-sdk that handles XRPC commands, heartbeat, and firehose processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLines: int(),
    xrpcCommandCount: int(),
    buildableInRepo: bool(),
    deploymentTarget: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFunctionalDomain = defineObject({
  apiName: "FunctionalDomain",
  displayName: "Functional Domain",
  pluralDisplayName: "Functional Domains",
  description: "A business-functional domain within the Kyber portal (hr, inbox, legal, marketing, production, resources, sales, scm, service, strategy, systems, tech, shell, finance, governance).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainName: str(),
    isicCode: str(),
    svelteAppPresent: bool(),
    kotodamaPresent: bool(),
    wranglerConfigPresent: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRole = defineObject({
  apiName: "GovernanceRole",
  displayName: "Governance Role",
  pluralDisplayName: "Governance Roles",
  description: "A named governance role defined within a Kotodama descriptor, with RACI assignments and agent system prompt bindings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    roleName: str(),
    responsibilityLevel: int(),
    agentPromptBound: bool(),
    crossDomainAccess: bool(),
    lastRoleChange: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFramework = defineObject({
  apiName: "ComplianceFramework",
  displayName: "Compliance Framework",
  pluralDisplayName: "Compliance Frameworks",
  description: "A named compliance framework referenced by Kotodama descriptors, governing admission and execution modes across Kyber domains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameworkName: str(),
    validationRequired: bool(),
    egressPolicy: str(),
    lastAuditDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDomainHasDescriptor = defineLink({
  apiName: "domainHasDescriptor",
  one: {
    object: objFunctionalDomain,
    metadata: {
      apiName: "descriptors",
      displayName: "descriptors",
      pluralDisplayName: "descriptors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaDescriptor,
    metadata: {
      apiName: "domain",
      displayName: "domain",
      pluralDisplayName: "domain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDescriptorDefinesRole = defineLink({
  apiName: "descriptorDefinesRole",
  one: {
    object: objKotodamaDescriptor,
    metadata: {
      apiName: "roles",
      displayName: "roles",
      pluralDisplayName: "roles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceRole,
    metadata: {
      apiName: "descriptor",
      displayName: "descriptor",
      pluralDisplayName: "descriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDescriptorReferencesFramework = defineLink({
  apiName: "descriptorReferencesFramework",
  one: {
    object: objKotodamaDescriptor,
    metadata: {
      apiName: "frameworks",
      displayName: "frameworks",
      pluralDisplayName: "frameworks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFramework,
    metadata: {
      apiName: "descriptor",
      displayName: "descriptor",
      pluralDisplayName: "descriptor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDomainHasWorker = defineLink({
  apiName: "domainHasWorker",
  one: {
    object: objFunctionalDomain,
    metadata: {
      apiName: "workers",
      displayName: "workers",
      pluralDisplayName: "workers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerActor,
    metadata: {
      apiName: "domain",
      displayName: "domain",
      pluralDisplayName: "domain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerEmitsToActor = defineLink({
  apiName: "workerEmitsToActor",
  one: {
    object: objWorkerActor,
    metadata: {
      apiName: "targetActors",
      displayName: "targetActors",
      pluralDisplayName: "targetActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyberActor,
    metadata: {
      apiName: "sourceWorker",
      displayName: "sourceWorker",
      pluralDisplayName: "sourceWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kyberPortalGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kyberPortalGovernanceGovernedRecords",
      displayName: "kyberPortalGovernanceGovernedRecords",
      pluralDisplayName: "kyberPortalGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaDescriptor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kyberPortalGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kyberPortalGovernanceDomainItems",
      displayName: "kyberPortalGovernanceDomainItems",
      pluralDisplayName: "kyberPortalGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaDescriptor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterKotodamaDescriptor = defineCreateObjectAction({
  objectType: objKotodamaDescriptor,
  apiName: "register-kotodama-descriptor",
  displayName: "Register Kotodama Descriptor",
  description: "Registers a new kotodama.jsonld governance descriptor into the ontology, validating domain slug and framework references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainSlug: reqStr(),
    frameworkName: reqStr(),
    roleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteGovernanceRole = defineCreateObjectAction({
  objectType: objGovernanceRole,
  apiName: "promote-governance-role",
  displayName: "Promote Governance Role",
  description: "Advances a governance role's responsibility level and optionally binds an agent system prompt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    roleName: reqStr(),
    responsibilityLevel: reqInt(),
    agentPromptBound: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleEgressPermission = defineCreateObjectAction({
  objectType: objWorkerActor,
  apiName: "toggle-egress-permission",
  displayName: "Toggle Egress Permission",
  description: "Sets or clears the Green-Cross ADR-2608130100 egress posture flag on a Cloudflare Worker actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLines: reqInt(),
    xrpcCommandCount: reqInt(),
    buildableInRepo: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateKotobaActor = defineCreateObjectAction({
  objectType: objKyberActor,
  apiName: "activate-kotoba-actor",
  displayName: "Activate Kotoba Actor",
  description: "Enables firehose subscription and records the initial heartbeat timestamp for a knowledge-graph actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorType: reqStr(),
    pdsRecordCount: reqInt(),
    firehoseEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditComplianceFramework = defineCreateObjectAction({
  objectType: objComplianceFramework,
  apiName: "audit-compliance-framework",
  displayName: "Audit Compliance Framework",
  description: "Records a new audit timestamp and re-validates execution mode and egress policy against current descriptors.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameworkName: reqStr(),
    validationRequired: reqBool(),
    egressPolicy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
