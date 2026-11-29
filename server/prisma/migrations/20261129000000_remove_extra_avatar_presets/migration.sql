UPDATE "User"
SET "avatar_preset_id" = replacement.kept_id
FROM (VALUES ('male-2', 'male-1'), ('female-2', 'female-1')) AS replacement(removed_id, kept_id)
WHERE "avatar_preset_id" = replacement.removed_id;
