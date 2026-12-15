import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CataloguingEntry } from './CataloguingEntry.js';
import type { EnvironmentalConditionRecord } from './EnvironmentalConditionRecord.js';
import type { AccessAuditLedgerEntry } from './AccessAuditLedgerEntry.js';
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

export namespace ArchivalCollectionItem {
  export type PropertyKeys =
    | 'accessionDate'
    | 'accessionNumber'
    | 'accessRestrictionLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDeaccessioned'
    | 'itemTitle'
    | 'storageLocationCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditLedgerEntries: AccessAuditLedgerEntry.ObjectSet;
    readonly cataloguingEntries: CataloguingEntry.ObjectSet;
    readonly conditionRecords: EnvironmentalConditionRecord.ObjectSet;
    readonly retrievalTasks: RobotRetrievalTask.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccessionDate'
     */
    readonly accessionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AccessionNumber'
     */
    readonly accessionNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AccessRestrictionLevel'
     */
    readonly accessRestrictionLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsDeaccessioned'
     */
    readonly isDeaccessioned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItemTitle'
     */
    readonly itemTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StorageLocationCode'
     */
    readonly storageLocationCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ArchivalCollectionItem, ArchivalCollectionItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArchivalCollectionItem.Props = keyof ArchivalCollectionItem.Props,
  > = $Osdk.Instance<ArchivalCollectionItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArchivalCollectionItem.Props = keyof ArchivalCollectionItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ArchivalCollectionItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ArchivalCollectionItem';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ArchivalCollectionItem.ObjectSet;
    props: ArchivalCollectionItem.Props;
    linksType: ArchivalCollectionItem.Links;
    strictProps: ArchivalCollectionItem.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ArchivalCollectionItem';
    description: 'A physical item held in the archival collection, tracked from accession through deaccession.';
    displayName: 'Archival Collection Item';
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
      auditLedgerEntries: $ObjectMetadata.Link<AccessAuditLedgerEntry, true>;
      cataloguingEntries: $ObjectMetadata.Link<CataloguingEntry, true>;
      conditionRecords: $ObjectMetadata.Link<EnvironmentalConditionRecord, true>;
      retrievalTasks: $ObjectMetadata.Link<RobotRetrievalTask, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccessionDate'
       */
      accessionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AccessionNumber'
       */
      accessionNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AccessRestrictionLevel'
       */
      accessRestrictionLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsDeaccessioned'
       */
      isDeaccessioned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItemTitle'
       */
      itemTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StorageLocationCode'
       */
      storageLocationCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ArchivalCollectionItem';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ArchivalCollectionItem = {
  type: 'object',
  apiName: 'ArchivalCollectionItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ArchivalCollectionItem',
  },
} satisfies ArchivalCollectionItem & { internalDoNotUseMetadata: { rid: string } } as ArchivalCollectionItem;
