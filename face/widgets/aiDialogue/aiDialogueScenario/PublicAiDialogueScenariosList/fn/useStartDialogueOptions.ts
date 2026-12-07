import { useState } from 'react'
import type { CreateAiDialogueInput } from '@/entities/aiDialogue/AiDialogueService'
import type { AiDialogueMode } from '@/entities/aiDialogue/repository/AiDialogueRepository'
import { type AiDialogueTextLevel, textLevels } from '@/entities/aiDialogue/ui/TextLevelSwitcher'
import { aiDialogueScenarioConfig } from '@/entities/aiDialogueScenario/lib/aiDialogueScenarioConfig'
import { localStorageManager } from '@/shared/utils/localStorageManager'
import { useStartDialogueIllustrationStyle } from './useStartDialogueIllustrationStyle'

export type StartDialogueOptions = Pick<CreateAiDialogueInput, 'cefrLevel'> & {
	mode: AiDialogueMode
	illustrationStyleId: string
	userScenarioAmendment: string | null
}

/**
 * Сложность и стиль нового диалога восстанавливаются из localStorage.
 * Пожелания к сцене относятся к конкретному сценарию, поэтому не сохраняются и начинаются с пустой строки.
 */
export function useStartDialogueOptions() {
	const [mode, changeMode] = useState<AiDialogueMode>('practice')
	const illustrationStyles = useStartDialogueIllustrationStyle()

	const [textLevel, setTextLevel] = useState<AiDialogueTextLevel>(function () {
		const savedLevel = localStorageManager.lastAiDialogProficiency.get()
		return textLevels.find((level) => level === savedLevel) ?? 'Any'
	})

	const selectedTextLevel = mode === 'exam' && textLevel === 'Any' ? 'A1' : textLevel

	const [userScenarioAmendment, setUserScenarioAmendment] = useState('')

	function changeTextLevel(level: AiDialogueTextLevel) {
		setTextLevel(level)
		localStorageManager.lastAiDialogProficiency.set(level)
	}

	const trimmedUserScenarioAmendment = userScenarioAmendment.trim()
	const isUserScenarioAmendmentTooLong =
		trimmedUserScenarioAmendment.length > aiDialogueScenarioConfig.userScenarioAmendmentMaxLength

	let options: StartDialogueOptions | null = null
	if (illustrationStyles.selectedStyleId && !isUserScenarioAmendmentTooLong) {
		options = {
			mode,
			cefrLevel: selectedTextLevel === 'Any' ? null : selectedTextLevel,
			illustrationStyleId: illustrationStyles.selectedStyleId,
			userScenarioAmendment: trimmedUserScenarioAmendment || null,
		}
	}

	return {
		mode,
		changeMode,
		textLevel: selectedTextLevel,
		changeTextLevel,
		userScenarioAmendment,
		changeUserScenarioAmendment: setUserScenarioAmendment,
		isUserScenarioAmendmentTooLong,
		options,
		illustrationStyles,
	}
}
