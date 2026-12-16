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

export const objLeanFormalizationUnit = defineObject({
  apiName: "LeanFormalizationUnit",
  displayName: "Lean Formalization Unit",
  pluralDisplayName: "Lean Formalization Units",
  description: "A Lean 4 source file or module within the repository containing formalized mathematical definitions, theorems, or proofs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    moduleNamespace: str(),
    hasSorry: bool(),
    lineCount: int(),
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

export const objMathematicalStructure = defineObject({
  apiName: "MathematicalStructure",
  displayName: "Mathematical Structure",
  pluralDisplayName: "Mathematical Structures",
  description: "A core mathematical object or concept being formalized, such as the absolute Galois group, fundamental group, or Frobenius endomorphism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    structureName: str(),
    mathematicalDomain: str(),
    isCoreObject: bool(),
    definitionCount: int(),
    theoremCount: int(),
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

export const objProofDependencyEdge = defineObject({
  apiName: "ProofDependencyEdge",
  displayName: "Proof Dependency Edge",
  pluralDisplayName: "Proof Dependency Edges",
  description: "A directed dependency between two formalization units, indicating that one unit imports or relies on definitions/theorems from another.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceModule: str(),
    targetModule: str(),
    dependencyType: str(),
    transitiveDepth: int(),
    isCircular: bool(),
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

export const objTheoremStatement = defineObject({
  apiName: "TheoremStatement",
  displayName: "Theorem Statement",
  pluralDisplayName: "Theorem Statements",
  description: "A formalized theorem or corollary within the repository, including its statement, hypotheses, and conclusion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    theoremName: str(),
    hypothesisCount: int(),
    conclusionType: str(),
    isProven: bool(),
    proofComplexity: dbl(),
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

export const objBuildArtifact = defineObject({
  apiName: "BuildArtifact",
  displayName: "Build Artifact",
  pluralDisplayName: "Build Artifacts",
  description: "An artifact produced by the lake build process, including compiled modules, dependencies, and build metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    buildStatus: str(),
    buildDurationSeconds: dbl(),
    mathlibVersion: str(),
    buildTimestamp: ts(),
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

export const objConjectureTarget = defineObject({
  apiName: "ConjectureTarget",
  displayName: "Conjecture Target",
  pluralDisplayName: "Conjecture Targets",
  description: "A major open conjecture or theorem that the repository aims to formalize, such as the ABC conjecture or inter-universal Teichmüller theory results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conjectureName: str(),
    proposer: str(),
    formalizationProgress: dbl(),
    isFullyFormalized: bool(),
    relatedTheoremCount: int(),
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

export const linkContainsMathematicalStructure = defineLink({
  apiName: "containsMathematicalStructure",
  one: {
    object: objLeanFormalizationUnit,
    metadata: {
      apiName: "containedStructures",
      displayName: "containedStructures",
      pluralDisplayName: "containedStructures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMathematicalStructure,
    metadata: {
      apiName: "containingUnits",
      displayName: "containingUnits",
      pluralDisplayName: "containingUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvesTheorem = defineLink({
  apiName: "provesTheorem",
  one: {
    object: objLeanFormalizationUnit,
    metadata: {
      apiName: "containedTheorems",
      displayName: "containedTheorems",
      pluralDisplayName: "containedTheorems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTheoremStatement,
    metadata: {
      apiName: "provingUnits",
      displayName: "provingUnits",
      pluralDisplayName: "provingUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetsConjecture = defineLink({
  apiName: "targetsConjecture",
  one: {
    object: objTheoremStatement,
    metadata: {
      apiName: "relatedTheorems",
      displayName: "relatedTheorems",
      pluralDisplayName: "relatedTheorems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConjectureTarget,
    metadata: {
      apiName: "targetedConjecture",
      displayName: "targetedConjecture",
      pluralDisplayName: "targetedConjecture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesArtifact = defineLink({
  apiName: "producesArtifact",
  one: {
    object: objLeanFormalizationUnit,
    metadata: {
      apiName: "generatedArtifacts",
      displayName: "generatedArtifacts",
      pluralDisplayName: "generatedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildArtifact,
    metadata: {
      apiName: "sourceUnits",
      displayName: "sourceUnits",
      pluralDisplayName: "sourceUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "iutLeanAnabelianGeometryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "iutLeanAnabelianGeometryGovernedRecords",
      displayName: "iutLeanAnabelianGeometryGovernedRecords",
      pluralDisplayName: "iutLeanAnabelianGeometryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeanFormalizationUnit,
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
  apiName: "iutLeanAnabelianGeometryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "iutLeanAnabelianGeometryDomainItems",
      displayName: "iutLeanAnabelianGeometryDomainItems",
      pluralDisplayName: "iutLeanAnabelianGeometryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeanFormalizationUnit,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFormalizationUnit = defineCreateObjectAction({
  objectType: objLeanFormalizationUnit,
  apiName: "register-formalization-unit",
  displayName: "Register Formalization Unit",
  description: "Register a new Lean 4 source file as a formalization unit in the ontology, capturing its path, namespace, and initial sorry status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    moduleNamespace: reqStr(),
    hasSorry: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateProofStatus = defineCreateObjectAction({
  objectType: objTheoremStatement,
  apiName: "update-proof-status",
  displayName: "Update Proof Status",
  description: "Update whether a theorem is fully proven or still contains sorry placeholders, reflecting the current state of formalization progress.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    theoremName: reqStr(),
    hypothesisCount: reqInt(),
    conclusionType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordBuildArtifact = defineCreateObjectAction({
  objectType: objBuildArtifact,
  apiName: "record-build-artifact",
  displayName: "Record Build Artifact",
  description: "Record the output of a lake build execution, including status, duration, and mathlib version used.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    buildStatus: reqStr(),
    buildDurationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkMathematicalStructure = defineCreateObjectAction({
  objectType: objLeanFormalizationUnit,
  apiName: "link-mathematical-structure",
  displayName: "Link Mathematical Structure",
  description: "Establish a relationship between a formalization unit and the mathematical structures it defines or proves about.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    moduleNamespace: reqStr(),
    hasSorry: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTrackConjectureProgress = defineCreateObjectAction({
  objectType: objConjectureTarget,
  apiName: "track-conjecture-progress",
  displayName: "Track Conjecture Progress",
  description: "Update the formalization progress metric for a conjecture target based on newly registered theorems and their proof status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conjectureName: reqStr(),
    proposer: reqStr(),
    formalizationProgress: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
