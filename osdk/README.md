<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/iut-lean — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-iut-lean-v1`
- **Display Name**: Anabelian Geometry Formalization Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `iutLeanAnabelianGeometryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `iutLeanAnabelianGeometryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LeanFormalizationUnit` (PK: `entityId`) — A Lean 4 source file or module within the repository containing formalized mathematical definitions, theorems, or proofs.
- `MathematicalStructure` (PK: `entityId`) — A core mathematical object or concept being formalized, such as the absolute Galois group, fundamental group, or Frobenius endomorphism.
- `ProofDependencyEdge` (PK: `entityId`) — A directed dependency between two formalization units, indicating that one unit imports or relies on definitions/theorems from another.
- `TheoremStatement` (PK: `entityId`) — A formalized theorem or corollary within the repository, including its statement, hypotheses, and conclusion.
- `BuildArtifact` (PK: `entityId`) — An artifact produced by the lake build process, including compiled modules, dependencies, and build metadata.
- `ConjectureTarget` (PK: `entityId`) — A major open conjecture or theorem that the repository aims to formalize, such as the ABC conjecture or inter-universal Teichmüller theory results.
