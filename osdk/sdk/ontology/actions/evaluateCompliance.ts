import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractVersion: {
      displayName: 'ContractVersion';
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
    evaluationCount: {
      displayName: 'EvaluationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governorType: {
      displayName: 'GovernorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastEvaluationTimestamp: {
      displayName: 'LastEvaluationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Triggers the governor to evaluate a market-entry procedure against all applicable statute provisions and produce a determination.
   */
  export interface Params {
    readonly contractVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorType: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastEvaluationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the governor to evaluate a market-entry procedure against all applicable statute provisions and produce a determination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the governor to evaluate a market-entry procedure against all applicable statute provisions and produce a determination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contractVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} evaluationCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorType
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEvaluationTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCompliance extends ActionDefinition<evaluateCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCompliance';
    description: 'Triggers the governor to evaluate a market-entry procedure against all applicable statute provisions and produce a determination.';
    displayName: 'Evaluate Compliance';
    modifiedEntities: {
      ComplianceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCompliance.ParamsDefinition;
    rid: 'ri.action.evaluate-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-compliance';

    signatures: evaluateCompliance.Signatures;
  };
  apiName: 'evaluateCompliance';
  type: 'action';
  unsanitizedApiName: 'evaluate-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCompliance: evaluateCompliance = {
  apiName: 'evaluateCompliance',
  type: 'action',
  unsanitizedApiName: 'evaluate-compliance',
  osdkMetadata: $osdkMetadata,
};
