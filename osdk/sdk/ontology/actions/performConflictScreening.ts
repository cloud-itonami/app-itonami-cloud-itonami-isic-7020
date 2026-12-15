import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performConflictScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conflictCount: {
      displayName: 'ConflictCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screenedAt: {
      displayName: 'ScreenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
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
   * Initiates a conflict-of-interest screening for an engagement, checking against existing engagements and stakeholder registries.
   */
  export interface Params {
    readonly conflictCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screenedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a conflict-of-interest screening for an engagement, checking against existing engagements and stakeholder registries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performConflictScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performConflictScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a conflict-of-interest screening for an engagement, checking against existing engagements and stakeholder registries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} conflictCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"timestamp">} screenedAt
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performConflictScreening extends ActionDefinition<performConflictScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performConflictScreening';
    description: 'Initiates a conflict-of-interest screening for an engagement, checking against existing engagements and stakeholder registries.';
    displayName: 'Perform Conflict Screening';
    modifiedEntities: {
      ConflictScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: performConflictScreening.ParamsDefinition;
    rid: 'ri.action.perform-conflict-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-conflict-screening';

    signatures: performConflictScreening.Signatures;
  };
  apiName: 'performConflictScreening';
  type: 'action';
  unsanitizedApiName: 'perform-conflict-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performConflictScreening: performConflictScreening = {
  apiName: 'performConflictScreening',
  type: 'action',
  unsanitizedApiName: 'perform-conflict-screening',
  osdkMetadata: $osdkMetadata,
};
