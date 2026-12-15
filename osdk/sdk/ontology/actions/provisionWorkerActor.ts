import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionWorkerActor {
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
    handlesFirehose: {
      displayName: 'HandlesFirehose';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    handlesHeartbeat: {
      displayName: 'HandlesHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    handlesXrpc: {
      displayName: 'HandlesXrpc';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sdkVersion: {
      displayName: 'SdkVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceLines: {
      displayName: 'SourceLines';
      multiplicity: false;
      nullable: false;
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Provisions a Cloudflare Worker actor by verifying SDK compatibility, configuring XRPC command handlers, and validating heartbeat and firehose subscriptions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlesFirehose?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly handlesHeartbeat?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly handlesXrpc?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sdkVersion: ActionParam.PrimitiveType<'string'>;

    readonly sourceLines: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Provisions a Cloudflare Worker actor by verifying SDK compatibility, configuring XRPC command handlers, and validating heartbeat and firehose subscriptions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionWorkerActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionWorkerActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Provisions a Cloudflare Worker actor by verifying SDK compatibility, configuring XRPC command handlers, and validating heartbeat and firehose subscriptions.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [handlesFirehose]
 * @param {ActionParam.PrimitiveType<"boolean">} [handlesHeartbeat]
 * @param {ActionParam.PrimitiveType<"boolean">} [handlesXrpc]
 * @param {ActionParam.PrimitiveType<"string">} sdkVersion
 * @param {ActionParam.PrimitiveType<"integer">} sourceLines
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface provisionWorkerActor extends ActionDefinition<provisionWorkerActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionWorkerActor';
    description: 'Provisions a Cloudflare Worker actor by verifying SDK compatibility, configuring XRPC command handlers, and validating heartbeat and firehose subscriptions.';
    displayName: 'Provision Worker Actor';
    modifiedEntities: {
      CloudflareWorkerActor: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionWorkerActor.ParamsDefinition;
    rid: 'ri.action.provision-worker-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-worker-actor';

    signatures: provisionWorkerActor.Signatures;
  };
  apiName: 'provisionWorkerActor';
  type: 'action';
  unsanitizedApiName: 'provision-worker-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionWorkerActor: provisionWorkerActor = {
  apiName: 'provisionWorkerActor',
  type: 'action',
  unsanitizedApiName: 'provision-worker-actor',
  osdkMetadata: $osdkMetadata,
};
