-- Сохраняем порядок блоков, пар переводов и пунктов списка.
CREATE FUNCTION pg_temp.explanation_markdown(blocks jsonb)
RETURNS text LANGUAGE sql IMMUTABLE STRICT AS $$
    SELECT string_agg(
        CASE block->>'type'
            WHEN 'text' THEN block #>> '{config,children}'
            WHEN 'list' THEN (
                SELECT string_agg('- ' || item, E'\n' ORDER BY pos)
                FROM jsonb_array_elements_text(block #> '{config,items}') WITH ORDINALITY AS items(item, pos)
            )
            WHEN 'examples' THEN (
                SELECT string_agg((item->>'original') || ' → ' || (item->>'translation'), E'\n\n' ORDER BY pos)
                FROM jsonb_array_elements(block #> '{config,items}') WITH ORDINALITY AS items(item, pos)
            )
        END, E'\n\n' ORDER BY idx
    )
    FROM jsonb_array_elements(NULLIF(blocks, 'null'::jsonb)) WITH ORDINALITY AS parts(block, idx)
$$;

ALTER TABLE "ExerciseSentenceTranslation"
    ALTER COLUMN "explanation" TYPE TEXT USING pg_temp.explanation_markdown("explanation");

DROP FUNCTION pg_temp.explanation_markdown(jsonb);
