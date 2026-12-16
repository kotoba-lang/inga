<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/inga — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-inga-v1`
- **Display Name**: Inga Consensus Plane
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ingaConsensusPlaneToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ingaConsensusPlaneToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ConsensusReplica` (PK: `entityId`) — A running replica node in the inga consensus network that maintains ordered state.
- `QuorumVote` (PK: `entityId`) — A signed vote cast by a replica during consensus rounds, stored in the vote store.
- `NativeActor` (PK: `entityId`) — A WASM-compiled actor module that executes kotoba S-form logic on the consensus plane.
- `KotobaProvenance` (PK: `entityId`) — A provenance record linking a kotoba source file to its compiled WASM artifact and test evidence.
- `NetworkEvidence` (PK: `entityId`) — An evidence bundle (receipt, logs, signatures) produced during a live consensus network run.
- `PrefixOracle` (PK: `entityId`) — A deterministic oracle that validates and orders native prefix operations before consensus.
