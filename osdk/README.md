<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kyber-qzzg06nh — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kyber-qzzg06nh-v1`
- **Display Name**: Kyber Portal Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kyberPortalGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kyberPortalGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KotodamaDescriptor` (PK: `entityId`) — A governance descriptor file (kotodama.jsonld) defining roles, RACI matrices, compliance frameworks, and agent system prompts for a Kyber functional domain.
- `KyberActor` (PK: `entityId`) — An actor entity within the kotoba/ knowledge-graph that produces entities, events, and reports on AT Protocol PDS records.
- `WorkerActor` (PK: `entityId`) — A Cloudflare Worker actor built on @etzhayyim/kotodama-host-sdk that handles XRPC commands, heartbeat, and firehose processing.
- `FunctionalDomain` (PK: `entityId`) — A business-functional domain within the Kyber portal (hr, inbox, legal, marketing, production, resources, sales, scm, service, strategy, systems, tech, shell, finance, governance).
- `GovernanceRole` (PK: `entityId`) — A named governance role defined within a Kotodama descriptor, with RACI assignments and agent system prompt bindings.
- `ComplianceFramework` (PK: `entityId`) — A named compliance framework referenced by Kotodama descriptors, governing admission and execution modes across Kyber domains.
