'use client'

import React, { useMemo, useState } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import { useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import ContentDivider from '@/shared/ui/content/ContentDivider/ContentDivider'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import FormError from '@/shared/ui/formRelated/FormError/FormError'
import FormFieldsWrapper from '@/shared/ui/formRelated/FormFieldsWrapper/FormFieldsWrapper'
import TextInput from '@/shared/ui/formRelated/TextInput/TextInput'
import OAuthButtons from '@/shared/ui/OAuthButtons/OAuthButtons'
import { FormStatus } from '@/shared/utils/forms'
import { useAuthValidationTexts } from '../fn/useAuthValidationTexts'
import { createLoginFormSchema, LoginFormData } from './fn/form'
import { useGetOnLoginFormSubmit } from './fn/submit'
import '../AuthForm.scss'

function AuthLoginForm({ onSuccess }: { onSuccess: () => void }) {
	const [formStatus, setFormStatus] = useState<FormStatus>('idle')
	const [formError, setFormError] = useState<null | string>(null)
	const t = useTranslations('auth')
	const validationTexts = useAuthValidationTexts()
	const loginFormSchema = useMemo(() => createLoginFormSchema(validationTexts), [validationTexts])

	const {
		register,
		handleSubmit,
		formState: { errors },
		setError,
	} = useForm<LoginFormData>({
		resolver: yupResolver(loginFormSchema),
	})

	const onSubmit = useGetOnLoginFormSubmit(setError, setFormStatus, setFormError, onSuccess)

	return (
		<div className='auth-form-content'>
			<OAuthButtons />
			<ContentDivider />
			<form onSubmit={handleSubmit(onSubmit)}>
				<FormFieldsWrapper>
					<TextInput
						label={t('fields.email')}
						error={errors.email?.message}
						inputProps={{
							...register('email', { required: true }),
							disabled: ['success', 'submitting'].includes(formStatus),
						}}
					/>
					<TextInput
						label={t('fields.password')}
						error={errors.password?.message}
						inputProps={{
							...register('password', { required: true }),
							disabled: ['success', 'submitting'].includes(formStatus),
							type: 'password',
						}}
					/>
					<Button size='big' block type='submit' disabled={['success', 'submitting'].includes(formStatus)}>
						{t('login.submit')}
					</Button>
					<FormError text={formError} />
				</FormFieldsWrapper>
			</form>
		</div>
	)
}

export default AuthLoginForm
