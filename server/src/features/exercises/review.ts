import type { TranslationVerdict } from 'prisma/generated/enums'

const intervals = [1, 3, 7, 14, 30]
export const masteryThreshold = intervals.length + 1

export function nextReview(streak: number, verdict: TranslationVerdict, now: Date) {
	if (verdict !== 'correct') {
		return { correct_streak: verdict === 'off_target' ? streak : 0 }
	}

	return {
		correct_streak: streak + 1,
		next_review_at: streak + 1 >= masteryThreshold ? null : new Date(now.getTime() + intervals[streak] * 86400000),
	}
}
