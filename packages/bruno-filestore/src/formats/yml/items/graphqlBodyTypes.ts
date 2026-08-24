import type { GraphQLBody } from '@opencollection/types/requests/graphql';

// @opencollection/types@0.12.0's GraphQLBody has no `extensions` field yet; widen locally
// until upstream adds it natively.
export type GraphQLBodyWithExtensions = GraphQLBody & { extensions?: string };
