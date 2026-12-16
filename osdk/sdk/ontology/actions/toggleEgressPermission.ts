import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace toggleEgressPermission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildableInRepo: {
      displayName: 'BuildableInRepo';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    deploymentTarget: {
      displayName: 'DeploymentTarget';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    xrpcCommandCount: {
      displayName: 'XrpcCommandCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Sets or clears the Green-Cross ADR-2608130100 egress posture flag on a Cloudflare Worker actor.
   */
  export interface Params {
    readonly buildableInRepo: ActionParam.PrimitiveType<'boolean'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentTarget?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceLines: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly xrpcCommandCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets or clears the Green-Cross ADR-2608130100 egress posture flag on a Cloudflare Worker actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: toggleEgressPermission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<toggleEgressPermission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets or clears the Green-Cross ADR-2608130100 egress posture flag on a Cloudflare Worker actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} buildableInRepo
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deploymentTarget]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} sourceLines
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} xrpcCommandCount
 */
export interface toggleEgressPermission extends ActionDefinition<toggleEgressPermission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'toggleEgressPermission';
    description: 'Sets or clears the Green-Cross ADR-2608130100 egress posture flag on a Cloudflare Worker actor.';
    displayName: 'Toggle Egress Permission';
    modifiedEntities: {
      WorkerActor: {
        created: true;
        modified: false;
      };
    };
    parameters: toggleEgressPermission.ParamsDefinition;
    rid: 'ri.action.toggle-egress-permission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'toggle-egress-permission';

    signatures: toggleEgressPermission.Signatures;
  };
  apiName: 'toggleEgressPermission';
  type: 'action';
  unsanitizedApiName: 'toggle-egress-permission';
  osdkMetadata: typeof $osdkMetadata;
}

export const toggleEgressPermission: toggleEgressPermission = {
  apiName: 'toggleEgressPermission',
  type: 'action',
  unsanitizedApiName: 'toggle-egress-permission',
  osdkMetadata: $osdkMetadata,
};
