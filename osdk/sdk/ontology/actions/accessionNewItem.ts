import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace accessionNewItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessionDate: {
      displayName: 'AccessionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    accessionNumber: {
      displayName: 'AccessionNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accessRestrictionLevel: {
      displayName: 'AccessRestrictionLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDeaccessioned: {
      displayName: 'IsDeaccessioned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemTitle: {
      displayName: 'ItemTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storageLocationCode: {
      displayName: 'StorageLocationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new physical item into the archival collection, assigning an accession number and initial storage location.
   */
  export interface Params {
    readonly accessionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly accessionNumber: ActionParam.PrimitiveType<'string'>;

    readonly accessRestrictionLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeaccessioned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemTitle: ActionParam.PrimitiveType<'string'>;

    readonly storageLocationCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new physical item into the archival collection, assigning an accession number and initial storage location.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: accessionNewItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<accessionNewItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new physical item into the archival collection, assigning an accession number and initial storage location.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [accessionDate]
 * @param {ActionParam.PrimitiveType<"string">} accessionNumber
 * @param {ActionParam.PrimitiveType<"string">} [accessRestrictionLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeaccessioned]
 * @param {ActionParam.PrimitiveType<"string">} itemTitle
 * @param {ActionParam.PrimitiveType<"string">} storageLocationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface accessionNewItem extends ActionDefinition<accessionNewItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'accessionNewItem';
    description: 'Register a new physical item into the archival collection, assigning an accession number and initial storage location.';
    displayName: 'Accession New Item';
    modifiedEntities: {
      ArchivalCollectionItem: {
        created: true;
        modified: false;
      };
    };
    parameters: accessionNewItem.ParamsDefinition;
    rid: 'ri.action.accession-new-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'accession-new-item';

    signatures: accessionNewItem.Signatures;
  };
  apiName: 'accessionNewItem';
  type: 'action';
  unsanitizedApiName: 'accession-new-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const accessionNewItem: accessionNewItem = {
  apiName: 'accessionNewItem',
  type: 'action',
  unsanitizedApiName: 'accession-new-item',
  osdkMetadata: $osdkMetadata,
};
