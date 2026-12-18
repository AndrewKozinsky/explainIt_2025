import { useTranslations } from 'next-intl'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import TextInput from '@/shared/ui/formRelated/TextInput/TextInput'
import LanguageSwitch from '@/shared/ui/LanguageSwitch/LanguageSwitch'
import type { LanguageCode } from '@/shared/utils/languages'
import { useLearningLanguage } from '@/shared/utils/useLearningLanguage'
import './LessonForm.scss'

type Props = {
	topic: string
	changeTopic: (text: string) => void
	onSubmit: (lang: LanguageCode) => void
	pending: boolean
	error?: string
}

export default function LessonForm({ topic, changeTopic, onSubmit, pending, error }: Props) {
	const t = useTranslations('myLessons')
	const { languages, language, changeLanguage } = useLearningLanguage()

	return (
		<form
			className='lesson-form'
			onSubmit={(event) => {
				event.preventDefault()
				onSubmit(language)
			}}
		>
			<TextInput
				block
				label={t('topic')}
				error={error}
				textareaProps={{
					id: 'lesson-topic',
					name: 'prompt',
					value: topic,
					onChange: (e) => changeTopic(e.target.value),
					rows: 7,
					maxLength: 2000,
					required: true,
					disabled: pending,
					placeholder: t('placeholder'),
				}}
			/>
			<fieldset className='lesson-form__languages'>
				<legend>{t('language')}</legend>
				<LanguageSwitch
					languages={languages}
					currentLang={language}
					onChange={changeLanguage}
					disabled={pending}
					wrap
				/>
			</fieldset>
			<Button type='submit' theme='outline' block disabled={!topic.trim()} loading={pending}>
				{t('create')}
			</Button>
		</form>
	)
}
