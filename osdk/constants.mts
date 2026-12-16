export const REPO_FULL_NAME = "kotoba-lang/inga" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-inga-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.ingaconsensusplane" as const;
export const ONTOLOGY_API_NAME = "kotobaLangInga" as const;
export const ONTOLOGY_DISPLAY_NAME = "Inga Consensus Plane" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kotoba stack's consensus plane (因果), covering ordering, state, execution, and quorum across replicas." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ingaConsensusPlaneToRepositoryAnchor",
    "fromObject": "ConsensusReplica",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ingaConsensusPlaneToCanonicalParent",
    "fromObject": "ConsensusReplica",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/inga-consensus-plane-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ConsensusReplica": "entityId",
  "QuorumVote": "entityId",
  "NativeActor": "entityId",
  "KotobaProvenance": "entityId",
  "NetworkEvidence": "entityId",
  "PrefixOracle": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-replica-to-live": {
    "objectType": "ConsensusReplica",
    "primaryKey": "entityId"
  },
  "record-quorum-vote": {
    "objectType": "QuorumVote",
    "primaryKey": "entityId"
  },
  "deploy-native-actor": {
    "objectType": "NativeActor",
    "primaryKey": "entityId"
  },
  "archive-network-evidence": {
    "objectType": "NetworkEvidence",
    "primaryKey": "entityId"
  },
  "rotate-prefix-oracle": {
    "objectType": "PrefixOracle",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
