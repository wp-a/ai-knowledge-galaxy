## Summary

Describe the content or UI change.

## Content Review

For knowledge graph changes:

- [ ] Node summaries are accurate and concise.
- [ ] Edges describe real prerequisite/similar/extends/applies/tooling/evaluates/contrasts relationships.
- [ ] Resources directly teach the node they are attached to.
- [ ] Resource `topics` include the node cluster or node id.
- [ ] Resource `qualityScore`, `qualityTier`, `reviewedAt`, and `qualityReason` are filled honestly.

## Verification

- [ ] `npm run validate:graph`
- [ ] `npm run test`
- [ ] `npm run e2e` when UI behavior changed
