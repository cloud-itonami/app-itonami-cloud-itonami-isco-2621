import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logAccessEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessedAt: {
      displayName: 'AccessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    accessedItemId: {
      displayName: 'AccessedItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accessorIdentity: {
      displayName: 'AccessorIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authorizationBasis: {
      displayName: 'AuthorizationBasis';
      multiplicity: false;
      nullable: false;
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
    isTamperEvident: {
      displayName: 'IsTamperEvident';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Append a tamper-evident entry to the access audit ledger recording an item access.
   */
  export interface Params {
    readonly accessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly accessedItemId: ActionParam.PrimitiveType<'string'>;

    readonly accessorIdentity: ActionParam.PrimitiveType<'string'>;

    readonly authorizationBasis: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTamperEvident?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a tamper-evident entry to the access audit ledger recording an item access.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logAccessEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logAccessEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a tamper-evident entry to the access audit ledger recording an item access.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [accessedAt]
 * @param {ActionParam.PrimitiveType<"string">} accessedItemId
 * @param {ActionParam.PrimitiveType<"string">} accessorIdentity
 * @param {ActionParam.PrimitiveType<"string">} authorizationBasis
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTamperEvident]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logAccessEvent extends ActionDefinition<logAccessEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logAccessEvent';
    description: 'Append a tamper-evident entry to the access audit ledger recording an item access.';
    displayName: 'Log Access Event';
    modifiedEntities: {
      AccessAuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: logAccessEvent.ParamsDefinition;
    rid: 'ri.action.log-access-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-access-event';

    signatures: logAccessEvent.Signatures;
  };
  apiName: 'logAccessEvent';
  type: 'action';
  unsanitizedApiName: 'log-access-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logAccessEvent: logAccessEvent = {
  apiName: 'logAccessEvent',
  type: 'action',
  unsanitizedApiName: 'log-access-event',
  osdkMetadata: $osdkMetadata,
};
