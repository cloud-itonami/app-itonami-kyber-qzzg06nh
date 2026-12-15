import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerKotobaActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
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
    entityCount: {
      displayName: 'EntityCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventCount: {
      displayName: 'EventCount';
      multiplicity: false;
      nullable: true;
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
    isSelfContained: {
      displayName: 'IsSelfContained';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pdsEndpoint: {
      displayName: 'PdsEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportCount: {
      displayName: 'ReportCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Registers a new Kotoba knowledge-graph actor by validating its PDS endpoint connectivity and initializing entity, event, and report counters.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityCount: ActionParam.PrimitiveType<'integer'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSelfContained?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pdsEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly reportCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new Kotoba knowledge-graph actor by validating its PDS endpoint connectivity and initializing entity, event, and report counters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerKotobaActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerKotobaActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new Kotoba knowledge-graph actor by validating its PDS endpoint connectivity and initializing entity, event, and report counters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} entityCount
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [eventCount]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSelfContained]
 * @param {ActionParam.PrimitiveType<"string">} pdsEndpoint
 * @param {ActionParam.PrimitiveType<"integer">} [reportCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerKotobaActor extends ActionDefinition<registerKotobaActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerKotobaActor';
    description: 'Registers a new Kotoba knowledge-graph actor by validating its PDS endpoint connectivity and initializing entity, event, and report counters.';
    displayName: 'Register Kotoba Actor';
    modifiedEntities: {
      KotobaActor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerKotobaActor.ParamsDefinition;
    rid: 'ri.action.register-kotoba-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-kotoba-actor';

    signatures: registerKotobaActor.Signatures;
  };
  apiName: 'registerKotobaActor';
  type: 'action';
  unsanitizedApiName: 'register-kotoba-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerKotobaActor: registerKotobaActor = {
  apiName: 'registerKotobaActor',
  type: 'action',
  unsanitizedApiName: 'register-kotoba-actor',
  osdkMetadata: $osdkMetadata,
};
