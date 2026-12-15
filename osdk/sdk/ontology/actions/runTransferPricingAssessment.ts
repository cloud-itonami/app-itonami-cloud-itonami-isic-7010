import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runTransferPricingAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    armLengthMargin: {
      displayName: 'ArmLengthMargin';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    assessmentCode: {
      displayName: 'AssessmentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    jurisdiction: {
      displayName: 'Jurisdiction';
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
   * Executes the per-jurisdiction transfer-pricing regulatory assessment for a unit.
   */
  export interface Params {
    readonly armLengthMargin: ActionParam.PrimitiveType<'double'>;

    readonly assessmentCode: ActionParam.PrimitiveType<'string'>;

    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly complianceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the per-jurisdiction transfer-pricing regulatory assessment for a unit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runTransferPricingAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runTransferPricingAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the per-jurisdiction transfer-pricing regulatory assessment for a unit.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} armLengthMargin
 * @param {ActionParam.PrimitiveType<"string">} assessmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [complianceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdiction
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runTransferPricingAssessment extends ActionDefinition<runTransferPricingAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runTransferPricingAssessment';
    description: 'Executes the per-jurisdiction transfer-pricing regulatory assessment for a unit.';
    displayName: 'Run Transfer Pricing Assessment';
    modifiedEntities: {
      TransferPricingAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: runTransferPricingAssessment.ParamsDefinition;
    rid: 'ri.action.run-transfer-pricing-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-transfer-pricing-assessment';

    signatures: runTransferPricingAssessment.Signatures;
  };
  apiName: 'runTransferPricingAssessment';
  type: 'action';
  unsanitizedApiName: 'run-transfer-pricing-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const runTransferPricingAssessment: runTransferPricingAssessment = {
  apiName: 'runTransferPricingAssessment',
  type: 'action',
  unsanitizedApiName: 'run-transfer-pricing-assessment',
  osdkMetadata: $osdkMetadata,
};
