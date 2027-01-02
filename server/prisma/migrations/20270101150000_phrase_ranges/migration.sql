BEGIN;

ALTER TABLE "SentencePhraseTranslation" ADD COLUMN "phrase_ranges" JSONB;

UPDATE "SentencePhraseTranslation"
SET "phrase_ranges" = jsonb_build_array(jsonb_build_object(
    'start', "phrase_start_offset",
    'end', "phrase_end_offset"
));

-- The composite sentence/language index also covers lookups by sentence alone.
DROP INDEX "SentencePhraseTranslation_sentence_id_idx";
ALTER TABLE "SentencePhraseTranslation"
    ALTER COLUMN "phrase_ranges" SET NOT NULL,
    DROP COLUMN "phrase_start_offset",
    DROP COLUMN "phrase_end_offset";

COMMIT;
