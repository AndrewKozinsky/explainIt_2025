ALTER TABLE "ExerciseSentenceTranslation"
ALTER COLUMN "explanation" TYPE JSONB USING
	CASE WHEN "explanation" IS NULL THEN NULL
	ELSE jsonb_build_array(jsonb_build_object('type', 'text', 'config', jsonb_build_object('children', "explanation")))
	END;

-- Повтор доступен сразу после ошибки, поэтому одного next_review_at для защиты от повторной отправки недостаточно.
ALTER TABLE "ExerciseSentenceProgress" ADD COLUMN "revision" INTEGER NOT NULL DEFAULT 0;
