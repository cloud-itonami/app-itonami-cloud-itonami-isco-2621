import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorGateDecision } from './GovernorGateDecision.js';
import type { ArchivalCollectionItem } from './ArchivalCollectionItem.js';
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

export namespace RobotRetrievalTask {
  export type PropertyKeys =
    | 'createdAt'
    | 'dispatchedAt'
    | 'dispatchedByActorId'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'retrievalDurationSeconds'
    | 'targetItemId'
    | 'taskStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly collectionItem: $SingleLinkAccessor<ArchivalCollectionItem>;
    readonly gateDecisions: GovernorGateDecision.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedAt'
     */
    readonly dispatchedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchedByActorId'
     */
    readonly dispatchedByActorId: $PropType['string'] | undefined;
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
     *   display name: 'RetrievalDurationSeconds'
     */
    readonly retrievalDurationSeconds: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetItemId'
     */
    readonly targetItemId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskStatus'
     */
    readonly taskStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RobotRetrievalTask, RobotRetrievalTask.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RobotRetrievalTask.Props = keyof RobotRetrievalTask.Props,
  > = $Osdk.Instance<RobotRetrievalTask, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RobotRetrievalTask.Props = keyof RobotRetrievalTask.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RobotRetrievalTask extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RobotRetrievalTask';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RobotRetrievalTask.ObjectSet;
    props: RobotRetrievalTask.Props;
    linksType: RobotRetrievalTask.Links;
    strictProps: RobotRetrievalTask.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RobotRetrievalTask';
    description: 'A dispatched task instructing the collection-handling robot to retrieve or return a physical item from storage.';
    displayName: 'Robot Retrieval Task';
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
      collectionItem: $ObjectMetadata.Link<ArchivalCollectionItem, false>;
      gateDecisions: $ObjectMetadata.Link<GovernorGateDecision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedAt'
       */
      dispatchedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchedByActorId'
       */
      dispatchedByActorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RetrievalDurationSeconds'
       */
      retrievalDurationSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetItemId'
       */
      targetItemId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskStatus'
       */
      taskStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RobotRetrievalTask';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RobotRetrievalTask = {
  type: 'object',
  apiName: 'RobotRetrievalTask',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RobotRetrievalTask',
  },
} satisfies RobotRetrievalTask & { internalDoNotUseMetadata: { rid: string } } as RobotRetrievalTask;
