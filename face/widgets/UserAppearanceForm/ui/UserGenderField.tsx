import { useId } from 'react'
import { useTranslations } from 'next-intl'
import type { UserGender } from '@/entities/user/UserService'
import RadioGroup from '@/shared/ui/formRelated/RadioGroup/RadioGroup'

type UserGenderFieldProps = {
	label: string
	gender: UserGender
	disabled: boolean
	onChange: (gender: UserGender) => void
}

function UserGenderField({ label, gender, disabled, onChange }: UserGenderFieldProps) {
	const t = useTranslations('mePage.gender')
	const name = useId()

	const config = [
		{
			label: t('male'),
			value: 'MALE',
			checked: gender === 'MALE',
			disabled,
			inputProps: { onChange: () => onChange('MALE') },
		},
		{
			label: t('female'),
			value: 'FEMALE',
			checked: gender === 'FEMALE',
			disabled,
			inputProps: { onChange: () => onChange('FEMALE') },
		},
	]

	return <RadioGroup label={label} name={name} direction='horizontal' config={config} />
}

export default UserGenderField
