import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRetrievalTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    dispatchedByActorId: {
      displayName: 'DispatchedByActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    retrievalDurationSeconds: {
      displayName: 'RetrievalDurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetItemId: {
      displayName: 'TargetItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskStatus: {
      displayName: 'TaskStatus';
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
   * Dispatch a robot retrieval task to fetch or return a specific collection item from storage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly dispatchedByActorId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retrievalDurationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetItemId: ActionParam.PrimitiveType<'string'>;

    readonly taskStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch a robot retrieval task to fetch or return a specific collection item from storage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRetrievalTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRetrievalTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch a robot retrieval task to fetch or return a specific collection item from storage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"string">} dispatchedByActorId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [retrievalDurationSeconds]
 * @param {ActionParam.PrimitiveType<"string">} targetItemId
 * @param {ActionParam.PrimitiveType<"string">} taskStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRetrievalTask extends ActionDefinition<dispatchRetrievalTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRetrievalTask';
    description: 'Dispatch a robot retrieval task to fetch or return a specific collection item from storage.';
    displayName: 'Dispatch Retrieval Task';
    modifiedEntities: {
      RobotRetrievalTask: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRetrievalTask.ParamsDefinition;
    rid: 'ri.action.dispatch-retrieval-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-retrieval-task';

    signatures: dispatchRetrievalTask.Signatures;
  };
  apiName: 'dispatchRetrievalTask';
  type: 'action';
  unsanitizedApiName: 'dispatch-retrieval-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRetrievalTask: dispatchRetrievalTask = {
  apiName: 'dispatchRetrievalTask',
  type: 'action',
  unsanitizedApiName: 'dispatch-retrieval-task',
  osdkMetadata: $osdkMetadata,
};
