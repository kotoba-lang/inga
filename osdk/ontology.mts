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

export const objConsensusReplica = defineObject({
  apiName: "ConsensusReplica",
  displayName: "Consensus Replica",
  pluralDisplayName: "Consensus Replicas",
  description: "A running replica node in the inga consensus network that maintains ordered state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    replicaVersion: str(),
    buildTimestamp: ts(),
    isLive: bool(),
    packSizeBytes: int(),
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

export const objQuorumVote = defineObject({
  apiName: "QuorumVote",
  displayName: "Quorum Vote",
  pluralDisplayName: "Quorum Votes",
  description: "A signed vote cast by a replica during consensus rounds, stored in the vote store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    voteRound: int(),
    voteTimestamp: ts(),
    isSigned: bool(),
    voteWeight: dbl(),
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

export const objNativeActor = defineObject({
  apiName: "NativeActor",
  displayName: "Native Actor",
  pluralDisplayName: "Native Actors",
  description: "A WASM-compiled actor module that executes kotoba S-form logic on the consensus plane.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorVersion: str(),
    buildTimestamp: ts(),
    isDeployed: bool(),
    executionCost: dbl(),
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

export const objKotobaProvenance = defineObject({
  apiName: "KotobaProvenance",
  displayName: "Kotoba Provenance",
  pluralDisplayName: "Kotoba Provenances",
  description: "A provenance record linking a kotoba source file to its compiled WASM artifact and test evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourcePath: str(),
    wasmPath: str(),
    provenanceTimestamp: ts(),
    isReproducible: bool(),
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

export const objNetworkEvidence = defineObject({
  apiName: "NetworkEvidence",
  displayName: "Network Evidence",
  pluralDisplayName: "Network Evidences",
  description: "An evidence bundle (receipt, logs, signatures) produced during a live consensus network run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceDate: ts(),
    nodeCount: int(),
    runDurationMs: int(),
    isVerified: bool(),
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

export const objPrefixOracle = defineObject({
  apiName: "PrefixOracle",
  displayName: "Prefix Oracle",
  pluralDisplayName: "Prefix Oracles",
  description: "A deterministic oracle that validates and orders native prefix operations before consensus.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    oracleVersion: str(),
    lastUpdated: ts(),
    isActive: bool(),
    orderingPrecision: dbl(),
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

export const linkReplicaCastVote = defineLink({
  apiName: "replicaCastVote",
  one: {
    object: objConsensusReplica,
    metadata: {
      apiName: "castVotes",
      displayName: "castVotes",
      pluralDisplayName: "castVotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQuorumVote,
    metadata: {
      apiName: "castingReplica",
      displayName: "castingReplica",
      pluralDisplayName: "castingReplica",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDeployedOnReplica = defineLink({
  apiName: "actorDeployedOnReplica",
  one: {
    object: objNativeActor,
    metadata: {
      apiName: "deployedActors",
      displayName: "deployedActors",
      pluralDisplayName: "deployedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsensusReplica,
    metadata: {
      apiName: "hostingReplica",
      displayName: "hostingReplica",
      pluralDisplayName: "hostingReplica",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvenanceCoversActor = defineLink({
  apiName: "provenanceCoversActor",
  one: {
    object: objKotobaProvenance,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNativeActor,
    metadata: {
      apiName: "coveredActor",
      displayName: "coveredActor",
      pluralDisplayName: "coveredActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceFromNetworkRun = defineLink({
  apiName: "evidenceFromNetworkRun",
  one: {
    object: objNetworkEvidence,
    metadata: {
      apiName: "evidenceBundles",
      displayName: "evidenceBundles",
      pluralDisplayName: "evidenceBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsensusReplica,
    metadata: {
      apiName: "participatingReplica",
      displayName: "participatingReplica",
      pluralDisplayName: "participatingReplica",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOracleOrdersPrefixForReplica = defineLink({
  apiName: "oracleOrdersPrefixForReplica",
  one: {
    object: objPrefixOracle,
    metadata: {
      apiName: "orderedPrefixes",
      displayName: "orderedPrefixes",
      pluralDisplayName: "orderedPrefixes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsensusReplica,
    metadata: {
      apiName: "orderedReplica",
      displayName: "orderedReplica",
      pluralDisplayName: "orderedReplica",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ingaConsensusPlaneToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ingaConsensusPlaneGovernedRecords",
      displayName: "ingaConsensusPlaneGovernedRecords",
      pluralDisplayName: "ingaConsensusPlaneGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsensusReplica,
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
  apiName: "ingaConsensusPlaneToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ingaConsensusPlaneDomainItems",
      displayName: "ingaConsensusPlaneDomainItems",
      pluralDisplayName: "ingaConsensusPlaneDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsensusReplica,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPromoteReplicaToLive = defineCreateObjectAction({
  objectType: objConsensusReplica,
  apiName: "promote-replica-to-live",
  displayName: "Promote Replica to Live",
  description: "Marks a consensus replica as live and eligible to participate in quorum voting.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    replicaVersion: reqStr(),
    buildTimestamp: reqTs(),
    isLive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQuorumVote = defineCreateObjectAction({
  objectType: objQuorumVote,
  apiName: "record-quorum-vote",
  displayName: "Record Quorum Vote",
  description: "Records a new signed vote for a consensus round, validating signature against the prefix oracle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    voteRound: reqInt(),
    voteTimestamp: reqTs(),
    isSigned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployNativeActor = defineCreateObjectAction({
  objectType: objNativeActor,
  apiName: "deploy-native-actor",
  displayName: "Deploy Native Actor",
  description: "Deploys a compiled WASM actor onto a consensus replica, verifying provenance and reproducibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorVersion: reqStr(),
    buildTimestamp: reqTs(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveNetworkEvidence = defineCreateObjectAction({
  objectType: objNetworkEvidence,
  apiName: "archive-network-evidence",
  displayName: "Archive Network Evidence",
  description: "Archives a completed network run's evidence bundle and marks it as verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceDate: reqTs(),
    nodeCount: reqInt(),
    runDurationMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotatePrefixOracle = defineCreateObjectAction({
  objectType: objPrefixOracle,
  apiName: "rotate-prefix-oracle",
  displayName: "Rotate Prefix Oracle",
  description: "Advances the prefix oracle to a new version, re-validating all pending prefix operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    oracleVersion: reqStr(),
    lastUpdated: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
