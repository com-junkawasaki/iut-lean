export const REPO_FULL_NAME = "com-junkawasaki/iut-lean" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-iut-lean-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.iutleananabeliangeometry" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiIutLean" as const;
export const ONTOLOGY_DISPLAY_NAME = "Anabelian Geometry Formalization Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking formalization artifacts, mathematical structures, and proof dependencies in the Lean 4 anabelian geometry and inter-universal Teichmüller theory repository." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "iutLeanAnabelianGeometryToRepositoryAnchor",
    "fromObject": "LeanFormalizationUnit",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "iutLeanAnabelianGeometryToCanonicalParent",
    "fromObject": "LeanFormalizationUnit",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/iut-lean-anabelian-geometry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LeanFormalizationUnit": "entityId",
  "MathematicalStructure": "entityId",
  "ProofDependencyEdge": "entityId",
  "TheoremStatement": "entityId",
  "BuildArtifact": "entityId",
  "ConjectureTarget": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-formalization-unit": {
    "objectType": "LeanFormalizationUnit",
    "primaryKey": "entityId"
  },
  "update-proof-status": {
    "objectType": "TheoremStatement",
    "primaryKey": "entityId"
  },
  "record-build-artifact": {
    "objectType": "BuildArtifact",
    "primaryKey": "entityId"
  },
  "link-mathematical-structure": {
    "objectType": "LeanFormalizationUnit",
    "primaryKey": "entityId"
  },
  "track-conjecture-progress": {
    "objectType": "ConjectureTarget",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
