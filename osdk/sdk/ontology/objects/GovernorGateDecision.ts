import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RobotRetrievalTask } from './RobotRetrievalTask.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GovernorGateDecision {
  export type PropertyKeys =
    | 'actionProposalId'
    | 'createdAt'
    | 'decidedAt'
    | 'decisionOutcome'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorRationale'
    | 'riskClassification'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly retrievalTask: $SingleLinkAccessor<RobotRetrievalTask>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActionProposalId'
     */
    readonly actionProposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecidedAt'
     */
    readonly decidedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionOutcome'
     */
    readonly decisionOutcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorRationale'
     */
    readonly governorRationale: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiskClassification'
     */
    readonly riskClassification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GovernorGateDecision, GovernorGateDecision.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorGateDecision.Props = keyof GovernorGateDecision.Props,
  > = $Osdk.Instance<GovernorGateDecision, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorGateDecision.Props = keyof GovernorGateDecision.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernorGateDecision extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernorGateDecision';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernorGateDecision.ObjectSet;
    props: GovernorGateDecision.Props;
    linksType: GovernorGateDecision.Links;
    strictProps: GovernorGateDecision.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GovernorGateDecision';
    description: 'An approval or denial record issued by the Archival Curatorial Governor for a proposed high-risk or safety-critical action.';
    displayName: 'Governor Gate Decision';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      retrievalTask: $ObjectMetadata.Link<RobotRetrievalTask, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActionProposalId'
       */
      actionProposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecidedAt'
       */
      decidedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionOutcome'
       */
      decisionOutcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorRationale'
       */
      governorRationale: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiskClassification'
       */
      riskClassification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GovernorGateDecision';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernorGateDecision = {
  type: 'object',
  apiName: 'GovernorGateDecision',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernorGateDecision',
  },
} satisfies GovernorGateDecision & { internalDoNotUseMetadata: { rid: string } } as GovernorGateDecision;
