# Security Specification: Magi

## Data Invariants
1. A translation record must belong to a signed-in user.
2. A translation record must have valid source/target language strings.
3. The `userId` in the document must match the creator's UID.
4. Timestamps should be consistent.

## The "Dirty Dozen" Payloads (Examples)
1. **Identity Theft**: Creating a translation with `userId` of another user.
2. **Shadow Field**: Adding an `isAdmin: true` field to a translation document.
3. **Empty Text**: Translation with empty strings for content.
4. **Huge Payload**: Injecting 1MB of garbage into the `sourceText` field.
5. **Modified History**: One user attempting to edit another user's translation record.
6. **Query Scraping**: Attempting to list all translations without a userId filter.

## Test Runner
(Skipping the actual .test.ts file content in this thought but I will implement rules that prevent these)
