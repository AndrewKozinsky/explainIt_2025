-- CreateEnum
CREATE TYPE "LessonVisibility" AS ENUM ('private', 'public');

-- CreateEnum
CREATE TYPE "LessonStatus" AS ENUM ('pending', 'generating', 'ready', 'failed');

-- CreateEnum
CREATE TYPE "TranslationVerdict" AS ENUM ('correct', 'off_target', 'incorrect');

-- CreateTable
CREATE TABLE "Lesson" (
    "id" SERIAL NOT NULL,
    "author_id" INTEGER NOT NULL,
    "prompt" TEXT NOT NULL,
    "title" TEXT,
    "native_language_code" "LanguageCode" NOT NULL,
    "learning_language_code" "LanguageCode" NOT NULL,
    "content" JSONB,
    "schema_version" INTEGER NOT NULL DEFAULT 1,
    "visibility" "LessonVisibility" NOT NULL DEFAULT 'private',
    "status" "LessonStatus" NOT NULL DEFAULT 'pending',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Lesson_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserLesson" (
    "user_id" INTEGER NOT NULL,
    "lesson_id" INTEGER NOT NULL,
    "added_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UserLesson_pkey" PRIMARY KEY ("user_id","lesson_id")
);

-- CreateTable
CREATE TABLE "LessonExercise" (
    "id" SERIAL NOT NULL,
    "lesson_id" INTEGER NOT NULL,
    "key" TEXT NOT NULL,
    "order_index" INTEGER NOT NULL,

    CONSTRAINT "LessonExercise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExerciseSentence" (
    "id" SERIAL NOT NULL,
    "exercise_id" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "guidance" TEXT,
    "order_index" INTEGER NOT NULL,

    CONSTRAINT "ExerciseSentence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExerciseSentenceTranslation" (
    "id" SERIAL NOT NULL,
    "sentence_id" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "verdict" "TranslationVerdict" NOT NULL,
    "explanation" TEXT,

    CONSTRAINT "ExerciseSentenceTranslation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExerciseSentenceProgress" (
    "user_id" INTEGER NOT NULL,
    "sentence_id" INTEGER NOT NULL,
    "correct_streak" INTEGER NOT NULL DEFAULT 0,
    "next_review_at" TIMESTAMP(3),

    CONSTRAINT "ExerciseSentenceProgress_pkey" PRIMARY KEY ("user_id","sentence_id")
);

-- CreateIndex
CREATE INDEX "Lesson_author_id_idx" ON "Lesson"("author_id");

-- CreateIndex
CREATE INDEX "UserLesson_lesson_id_idx" ON "UserLesson"("lesson_id");

-- CreateIndex
CREATE UNIQUE INDEX "LessonExercise_lesson_id_key_key" ON "LessonExercise"("lesson_id", "key");

-- CreateIndex
CREATE UNIQUE INDEX "ExerciseSentence_exercise_id_order_index_key" ON "ExerciseSentence"("exercise_id", "order_index");

-- CreateIndex
CREATE UNIQUE INDEX "ExerciseSentenceTranslation_sentence_id_text_key" ON "ExerciseSentenceTranslation"("sentence_id", "text");

-- CreateIndex
CREATE INDEX "ExerciseSentenceProgress_user_id_next_review_at_idx" ON "ExerciseSentenceProgress"("user_id", "next_review_at");

-- CreateIndex
CREATE INDEX "ExerciseSentenceProgress_sentence_id_idx" ON "ExerciseSentenceProgress"("sentence_id");

-- AddForeignKey
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserLesson" ADD CONSTRAINT "UserLesson_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserLesson" ADD CONSTRAINT "UserLesson_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LessonExercise" ADD CONSTRAINT "LessonExercise_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseSentence" ADD CONSTRAINT "ExerciseSentence_exercise_id_fkey" FOREIGN KEY ("exercise_id") REFERENCES "LessonExercise"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseSentenceTranslation" ADD CONSTRAINT "ExerciseSentenceTranslation_sentence_id_fkey" FOREIGN KEY ("sentence_id") REFERENCES "ExerciseSentence"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseSentenceProgress" ADD CONSTRAINT "ExerciseSentenceProgress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseSentenceProgress" ADD CONSTRAINT "ExerciseSentenceProgress_sentence_id_fkey" FOREIGN KEY ("sentence_id") REFERENCES "ExerciseSentence"("id") ON DELETE CASCADE ON UPDATE CASCADE;

