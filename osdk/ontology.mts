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
  description: "Common governed interface for cloud-itonami/app-itonami-kyber-qzzg06nh under ADR-2608130100 and ADR-0093.",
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

export const objKotodamaDescriptor = defineObject({
  apiName: "KotodamaDescriptor",
  displayName: "Kotodama Governance Descriptor",
  pluralDisplayName: "Kotodama Governance Descriptors",
  description: "A JSON-LD governance descriptor file (kotodama.jsonld) that defines roles, RACI matrices, compliance frameworks, or agent system prompts for a Kyber portal subdomain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subdomain: str(),
    descriptorType: str(),
    frameworkName: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaActor = defineObject({
  apiName: "KotobaActor",
  displayName: "Kotoba Knowledge-Graph Actor",
  pluralDisplayName: "Kotoba Knowledge-Graph Actors",
  description: "A self-contained knowledge-graph actor within the kotoba/ directory that manages entities, events, and reports stored on AT Protocol PDS records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    pdsEndpoint: str(),
    entityCount: int(),
    eventCount: int(),
    reportCount: int(),
    isSelfContained: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCloudflareWorkerActor = defineObject({
  apiName: "CloudflareWorkerActor",
  displayName: "Cloudflare Worker Actor",
  pluralDisplayName: "Cloudflare Worker Actors",
  description: "A Cloudflare Worker actor built on @etzhayyim/kotodama-host-sdk that handles XRPC commands, heartbeat signals, and firehose event processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    sourceLines: int(),
    sdkVersion: str(),
    handlesXrpc: bool(),
    handlesHeartbeat: bool(),
    handlesFirehose: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSvelteAppView = defineObject({
  apiName: "SvelteAppView",
  displayName: "Svelte Application View",
  pluralDisplayName: "Svelte Application Views",
  description: "A Svelte-based front-end application view within the appview directory, providing a portal interface for a specific Kyber subdomain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewName: str(),
    subdomain: str(),
    hasTailwind: bool(),
    hasVite: bool(),
    hasWrangler: bool(),
    isStandaloneInstallable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKyberSubdomain = defineObject({
  apiName: "KyberSubdomain",
  displayName: "Kyber Portal Subdomain",
  pluralDisplayName: "Kyber Portal Subdomains",
  description: "A logical subdomain within the Kyber business portal representing a functional area such as HR, finance, legal, or supply chain management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subdomainName: str(),
    displayName: str(),
    extractionSuffix: str(),
    isicCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintDefinition = defineObject({
  apiName: "BlueprintDefinition",
  displayName: "Blueprint Definition",
  pluralDisplayName: "Blueprint Definitions",
  description: "The top-level blueprint.edn definition that classifies the Kyber portal application within the itonami registry using ISIC Rev.5 codes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainCategory: str(),
    waveNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernsSubdomain = defineLink({
  apiName: "governsSubdomain",
  one: {
    object: objKotodamaDescriptor,
    metadata: {
      apiName: "governedSubdomains",
      displayName: "governedSubdomains",
      pluralDisplayName: "governedSubdomains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyberSubdomain,
    metadata: {
      apiName: "governingDescriptors",
      displayName: "governingDescriptors",
      pluralDisplayName: "governingDescriptors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostsActor = defineLink({
  apiName: "hostsActor",
  one: {
    object: objKyberSubdomain,
    metadata: {
      apiName: "kotobaActors",
      displayName: "kotobaActors",
      pluralDisplayName: "kotobaActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaActor,
    metadata: {
      apiName: "hostSubdomain",
      displayName: "hostSubdomain",
      pluralDisplayName: "hostSubdomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploysWorker = defineLink({
  apiName: "deploysWorker",
  one: {
    object: objKyberSubdomain,
    metadata: {
      apiName: "workerActors",
      displayName: "workerActors",
      pluralDisplayName: "workerActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCloudflareWorkerActor,
    metadata: {
      apiName: "deployingSubdomain",
      displayName: "deployingSubdomain",
      pluralDisplayName: "deployingSubdomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRendersView = defineLink({
  apiName: "rendersView",
  one: {
    object: objKyberSubdomain,
    metadata: {
      apiName: "appViews",
      displayName: "appViews",
      pluralDisplayName: "appViews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSvelteAppView,
    metadata: {
      apiName: "renderingSubdomain",
      displayName: "renderingSubdomain",
      pluralDisplayName: "renderingSubdomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassifiesBlueprint = defineLink({
  apiName: "classifiesBlueprint",
  one: {
    object: objBlueprintDefinition,
    metadata: {
      apiName: "classifiedSubdomains",
      displayName: "classifiedSubdomains",
      pluralDisplayName: "classifiedSubdomains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyberSubdomain,
    metadata: {
      apiName: "classifyingBlueprint",
      displayName: "classifyingBlueprint",
      pluralDisplayName: "classifyingBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionActivateKotodamaDescriptor = defineCreateObjectAction({
  objectType: objKotodamaDescriptor,
  apiName: "activate-kotodama-descriptor",
  displayName: "Activate Kotodama Descriptor",
  description: "Sets the isActive property of a Kotodama governance descriptor to true, enabling it to influence portal behavior for its associated subdomain.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subdomain: reqStr(),
    descriptorType: reqStr(),
    frameworkName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaActor = defineCreateObjectAction({
  objectType: objKotobaActor,
  apiName: "register-kotoba-actor",
  displayName: "Register Kotoba Actor",
  description: "Registers a new Kotoba knowledge-graph actor by validating its PDS endpoint connectivity and initializing entity, event, and report counters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    pdsEndpoint: reqStr(),
    entityCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionWorkerActor = defineCreateObjectAction({
  objectType: objCloudflareWorkerActor,
  apiName: "provision-worker-actor",
  displayName: "Provision Worker Actor",
  description: "Provisions a Cloudflare Worker actor by verifying SDK compatibility, configuring XRPC command handlers, and validating heartbeat and firehose subscriptions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    sourceLines: reqInt(),
    sdkVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateSvelteView = defineCreateObjectAction({
  objectType: objSvelteAppView,
  apiName: "validate-svelte-view",
  displayName: "Validate Svelte View",
  description: "Runs dependency resolution checks on a Svelte application view to determine whether it can be installed standalone or requires the monorepo context.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewName: reqStr(),
    subdomain: reqStr(),
    hasTailwind: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateSubdomain = defineCreateObjectAction({
  objectType: objKyberSubdomain,
  apiName: "deactivate-subdomain",
  displayName: "Deactivate Subdomain",
  description: "Sets the isActive property of a Kyber portal subdomain to false, suspending all associated descriptors, actors, workers, and views.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subdomainName: reqStr(),
    displayName: reqStr(),
    extractionSuffix: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReclassifyBlueprint = defineCreateObjectAction({
  objectType: objBlueprintDefinition,
  apiName: "reclassify-blueprint",
  displayName: "Reclassify Blueprint",
  description: "Updates the ISIC Rev.5 classification code on a blueprint definition after re-validation against the cloud-itonami/app-itonami-org-un-isic registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
