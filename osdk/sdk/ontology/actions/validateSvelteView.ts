import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateSvelteView {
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
    hasTailwind: {
      displayName: 'HasTailwind';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    hasVite: {
      displayName: 'HasVite';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    hasWrangler: {
      displayName: 'HasWrangler';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isStandaloneInstallable: {
      displayName: 'IsStandaloneInstallable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    subdomain: {
      displayName: 'Subdomain';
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
    viewName: {
      displayName: 'ViewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Runs dependency resolution checks on a Svelte application view to determine whether it can be installed standalone or requires the monorepo context.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasTailwind: ActionParam.PrimitiveType<'boolean'>;

    readonly hasVite?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly hasWrangler?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isStandaloneInstallable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly subdomain: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs dependency resolution checks on a Svelte application view to determine whether it can be installed standalone or requires the monorepo context.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateSvelteView.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateSvelteView.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs dependency resolution checks on a Svelte application view to determine whether it can be installed standalone or requires the monorepo context.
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
 * @param {ActionParam.PrimitiveType<"boolean">} hasTailwind
 * @param {ActionParam.PrimitiveType<"boolean">} [hasVite]
 * @param {ActionParam.PrimitiveType<"boolean">} [hasWrangler]
 * @param {ActionParam.PrimitiveType<"boolean">} [isStandaloneInstallable]
 * @param {ActionParam.PrimitiveType<"string">} subdomain
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} viewName
 */
export interface validateSvelteView extends ActionDefinition<validateSvelteView.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateSvelteView';
    description: 'Runs dependency resolution checks on a Svelte application view to determine whether it can be installed standalone or requires the monorepo context.';
    displayName: 'Validate Svelte View';
    modifiedEntities: {
      SvelteAppView: {
        created: true;
        modified: false;
      };
    };
    parameters: validateSvelteView.ParamsDefinition;
    rid: 'ri.action.validate-svelte-view';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-svelte-view';

    signatures: validateSvelteView.Signatures;
  };
  apiName: 'validateSvelteView';
  type: 'action';
  unsanitizedApiName: 'validate-svelte-view';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateSvelteView: validateSvelteView = {
  apiName: 'validateSvelteView',
  type: 'action',
  unsanitizedApiName: 'validate-svelte-view',
  osdkMetadata: $osdkMetadata,
};
