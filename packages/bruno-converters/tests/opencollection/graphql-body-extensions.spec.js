import { describe, it, expect } from '@jest/globals';
import { fromOpenCollectionBody, toOpenCollectionGraphqlBody } from '../../src/opencollection/common/body';

describe('fromOpenCollectionBody — graphql extensions', () => {
  it('carries the extensions field through alongside query and variables', () => {
    const ocBody = {
      query: '{ hello }',
      variables: '{"id":1}',
      extensions: '{"persistedQuery":{"version":1}}'
    };

    const brunoBody = fromOpenCollectionBody(ocBody, 'graphql');

    expect(brunoBody.graphql).toEqual({
      query: '{ hello }',
      variables: '{"id":1}',
      extensions: '{"persistedQuery":{"version":1}}'
    });
  });

  it('defaults extensions to an empty string when absent (backwards compatibility)', () => {
    const ocBody = { query: '{ hello }', variables: '{"id":1}' };

    const brunoBody = fromOpenCollectionBody(ocBody, 'graphql');

    expect(brunoBody.graphql.extensions).toBe('');
  });
});

describe('toOpenCollectionGraphqlBody — extensions', () => {
  it('serializes the extensions field alongside query and variables', () => {
    const brunoBody = {
      mode: 'graphql',
      graphql: {
        query: '{ hello }',
        variables: '{"id":1}',
        extensions: '{"persistedQuery":{"version":1}}'
      }
    };

    expect(toOpenCollectionGraphqlBody(brunoBody)).toEqual({
      query: '{ hello }',
      variables: '{"id":1}',
      extensions: '{"persistedQuery":{"version":1}}'
    });
  });

  it('defaults extensions to an empty string when unset (backwards compatibility)', () => {
    const brunoBody = {
      mode: 'graphql',
      graphql: { query: '{ hello }', variables: '{"id":1}' }
    };

    expect(toOpenCollectionGraphqlBody(brunoBody).extensions).toBe('');
  });
});
