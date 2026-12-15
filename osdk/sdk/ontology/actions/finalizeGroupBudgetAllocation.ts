import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeGroupBudgetAllocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocationTimestamp: {
      displayName: 'AllocationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    finalizedFlag: {
      displayName: 'FinalizedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    fiscalPeriod: {
      displayName: 'FiscalPeriod';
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
    policyVersion: {
      displayName: 'PolicyVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalAllocation: {
      displayName: 'TotalAllocation';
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
   * Locks and finalizes the group budget allocation for the specified fiscal period.
   */
  export interface Params {
    readonly allocationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizedFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly fiscalPeriod: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly policyVersion: ActionParam.PrimitiveType<'string'>;

    readonly totalAllocation: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Locks and finalizes the group budget allocation for the specified fiscal period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeGroupBudgetAllocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeGroupBudgetAllocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Locks and finalizes the group budget allocation for the specified fiscal period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocationTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [finalizedFlag]
 * @param {ActionParam.PrimitiveType<"string">} fiscalPeriod
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} policyVersion
 * @param {ActionParam.PrimitiveType<"double">} totalAllocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeGroupBudgetAllocation extends ActionDefinition<finalizeGroupBudgetAllocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeGroupBudgetAllocation';
    description: 'Locks and finalizes the group budget allocation for the specified fiscal period.';
    displayName: 'Finalize Group Budget Allocation';
    modifiedEntities: {
      GroupBudgetAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeGroupBudgetAllocation.ParamsDefinition;
    rid: 'ri.action.finalize-group-budget-allocation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-group-budget-allocation';

    signatures: finalizeGroupBudgetAllocation.Signatures;
  };
  apiName: 'finalizeGroupBudgetAllocation';
  type: 'action';
  unsanitizedApiName: 'finalize-group-budget-allocation';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeGroupBudgetAllocation: finalizeGroupBudgetAllocation = {
  apiName: 'finalizeGroupBudgetAllocation',
  type: 'action',
  unsanitizedApiName: 'finalize-group-budget-allocation',
  osdkMetadata: $osdkMetadata,
};
