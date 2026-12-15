import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEnvironmentalReading {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isWithinPreservationThreshold: {
      displayName: 'IsWithinPreservationThreshold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lightExposureLux: {
      displayName: 'LightExposureLux';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    relativeHumidityPercent: {
      displayName: 'RelativeHumidityPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sensorZoneCode: {
      displayName: 'SensorZoneCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    temperatureCelsius: {
      displayName: 'TemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Log a new environmental condition reading captured by the collection-handling robot sensor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinPreservationThreshold?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lightExposureLux?: ActionParam.PrimitiveType<'double'> | null;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly relativeHumidityPercent: ActionParam.PrimitiveType<'double'>;

    readonly sensorZoneCode: ActionParam.PrimitiveType<'string'>;

    readonly temperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new environmental condition reading captured by the collection-handling robot sensor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEnvironmentalReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEnvironmentalReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new environmental condition reading captured by the collection-handling robot sensor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinPreservationThreshold]
 * @param {ActionParam.PrimitiveType<"double">} [lightExposureLux]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"double">} relativeHumidityPercent
 * @param {ActionParam.PrimitiveType<"string">} sensorZoneCode
 * @param {ActionParam.PrimitiveType<"double">} temperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordEnvironmentalReading extends ActionDefinition<recordEnvironmentalReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEnvironmentalReading';
    description: 'Log a new environmental condition reading captured by the collection-handling robot sensor.';
    displayName: 'Record Environmental Reading';
    modifiedEntities: {
      EnvironmentalConditionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEnvironmentalReading.ParamsDefinition;
    rid: 'ri.action.record-environmental-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-environmental-reading';

    signatures: recordEnvironmentalReading.Signatures;
  };
  apiName: 'recordEnvironmentalReading';
  type: 'action';
  unsanitizedApiName: 'record-environmental-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEnvironmentalReading: recordEnvironmentalReading = {
  apiName: 'recordEnvironmentalReading',
  type: 'action',
  unsanitizedApiName: 'record-environmental-reading',
  osdkMetadata: $osdkMetadata,
};
