import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordQuorumVote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    voteRound: {
      displayName: 'VoteRound';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    voteTimestamp: {
      displayName: 'VoteTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    voteWeight: {
      displayName: 'VoteWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Records a new signed vote for a consensus round, validating signature against the prefix oracle.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSigned: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteRound: ActionParam.PrimitiveType<'integer'>;

    readonly voteTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly voteWeight?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new signed vote for a consensus round, validating signature against the prefix oracle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordQuorumVote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordQuorumVote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new signed vote for a consensus round, validating signature against the prefix oracle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSigned
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} voteRound
 * @param {ActionParam.PrimitiveType<"timestamp">} voteTimestamp
 * @param {ActionParam.PrimitiveType<"double">} [voteWeight]
 */
export interface recordQuorumVote extends ActionDefinition<recordQuorumVote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordQuorumVote';
    description: 'Records a new signed vote for a consensus round, validating signature against the prefix oracle.';
    displayName: 'Record Quorum Vote';
    modifiedEntities: {
      QuorumVote: {
        created: true;
        modified: false;
      };
    };
    parameters: recordQuorumVote.ParamsDefinition;
    rid: 'ri.action.record-quorum-vote';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-quorum-vote';

    signatures: recordQuorumVote.Signatures;
  };
  apiName: 'recordQuorumVote';
  type: 'action';
  unsanitizedApiName: 'record-quorum-vote';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordQuorumVote: recordQuorumVote = {
  apiName: 'recordQuorumVote',
  type: 'action',
  unsanitizedApiName: 'record-quorum-vote',
  osdkMetadata: $osdkMetadata,
};
