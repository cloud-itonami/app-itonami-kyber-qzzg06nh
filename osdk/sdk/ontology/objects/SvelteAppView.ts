import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KyberSubdomain } from './KyberSubdomain.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SvelteAppView {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasTailwind'
    | 'hasVite'
    | 'hasWrangler'
    | 'isStandaloneInstallable'
    | 'subdomain'
    | 'updatedAt'
    | 'validationDigest'
    | 'viewName';

  export interface Links {
    readonly renderingSubdomain: $SingleLinkAccessor<KyberSubdomain>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasTailwind'
     */
    readonly hasTailwind: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasVite'
     */
    readonly hasVite: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasWrangler'
     */
    readonly hasWrangler: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsStandaloneInstallable'
     */
    readonly isStandaloneInstallable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Subdomain'
     */
    readonly subdomain: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ViewName'
     */
    readonly viewName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SvelteAppView, SvelteAppView.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SvelteAppView.Props = keyof SvelteAppView.Props,
  > = $Osdk.Instance<SvelteAppView, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SvelteAppView.Props = keyof SvelteAppView.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SvelteAppView extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SvelteAppView';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SvelteAppView.ObjectSet;
    props: SvelteAppView.Props;
    linksType: SvelteAppView.Links;
    strictProps: SvelteAppView.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SvelteAppView';
    description: 'A Svelte-based front-end application view within the appview directory, providing a portal interface for a specific Kyber subdomain.';
    displayName: 'Svelte Application View';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      renderingSubdomain: $ObjectMetadata.Link<KyberSubdomain, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasTailwind'
       */
      hasTailwind: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasVite'
       */
      hasVite: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasWrangler'
       */
      hasWrangler: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsStandaloneInstallable'
       */
      isStandaloneInstallable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Subdomain'
       */
      subdomain: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ViewName'
       */
      viewName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SvelteAppView';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SvelteAppView = {
  type: 'object',
  apiName: 'SvelteAppView',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SvelteAppView',
  },
} satisfies SvelteAppView & { internalDoNotUseMetadata: { rid: string } } as SvelteAppView;
