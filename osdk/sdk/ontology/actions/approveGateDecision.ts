import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGateDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionProposalId: {
      displayName: 'ActionProposalId';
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
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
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
    governorRationale: {
      displayName: 'GovernorRationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskClassification: {
      displayName: 'RiskClassification';
      multiplicity: false;
      nullable: true;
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
   * Issue a governor approval for a pending high-risk or safety-critical action proposal.
   */
  export interface Params {
    readonly actionProposalId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRationale: ActionParam.PrimitiveType<'string'>;

    readonly riskClassification?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a governor approval for a pending high-risk or safety-critical action proposal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGateDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGateDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a governor approval for a pending high-risk or safety-critical action proposal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionProposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorRationale
 * @param {ActionParam.PrimitiveType<"string">} [riskClassification]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGateDecision extends ActionDefinition<approveGateDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGateDecision';
    description: 'Issue a governor approval for a pending high-risk or safety-critical action proposal.';
    displayName: 'Approve Gate Decision';
    modifiedEntities: {
      GovernorGateDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGateDecision.ParamsDefinition;
    rid: 'ri.action.approve-gate-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-gate-decision';

    signatures: approveGateDecision.Signatures;
  };
  apiName: 'approveGateDecision';
  type: 'action';
  unsanitizedApiName: 'approve-gate-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGateDecision: approveGateDecision = {
  apiName: 'approveGateDecision',
  type: 'action',
  unsanitizedApiName: 'approve-gate-decision',
  osdkMetadata: $osdkMetadata,
};
