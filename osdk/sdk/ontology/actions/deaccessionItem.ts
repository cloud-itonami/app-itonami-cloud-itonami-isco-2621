import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deaccessionItem {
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
   * Mark a collection item as deaccessioned. This is a safety-critical action requiring governor gate approval.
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
     * Mark a collection item as deaccessioned. This is a safety-critical action requiring governor gate approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deaccessionItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deaccessionItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a collection item as deaccessioned. This is a safety-critical action requiring governor gate approval.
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
export interface deaccessionItem extends ActionDefinition<deaccessionItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deaccessionItem';
    description: 'Mark a collection item as deaccessioned. This is a safety-critical action requiring governor gate approval.';
    displayName: 'Deaccession Item';
    modifiedEntities: {
      ArchivalCollectionItem: {
        created: true;
        modified: false;
      };
    };
    parameters: deaccessionItem.ParamsDefinition;
    rid: 'ri.action.deaccession-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deaccession-item';

    signatures: deaccessionItem.Signatures;
  };
  apiName: 'deaccessionItem';
  type: 'action';
  unsanitizedApiName: 'deaccession-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const deaccessionItem: deaccessionItem = {
  apiName: 'deaccessionItem',
  type: 'action',
  unsanitizedApiName: 'deaccession-item',
  osdkMetadata: $osdkMetadata,
};
