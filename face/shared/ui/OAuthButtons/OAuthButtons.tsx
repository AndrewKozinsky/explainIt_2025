import React from 'react'
import { useTranslations } from 'next-intl'
import Button from '../formRelated/buttons/Button/Button'
import { GithubButtonIcon } from '../icons/buttonIcons/standard/GitHubButtonIcon'
import { GoogleButtonIcon } from '../icons/buttonIcons/standard/GoogleButtonIcon'
// import { YandexButtonIcon } from '../icons/buttonIcons/standard/YandexButtonIcon'
import { useGetOnButtonClick } from './fn/onButtonClick'
import './OAuthButtons.scss'

function OAuthButtons() {
	const t = useTranslations('auth.oauth')
	const onGitHubClick = useGetOnButtonClick('github')
	const onGoogleClick = useGetOnButtonClick('google')
	// const onYandexClick = useGetOnButtonClick('yandex')

	return (
		<div className='oauth'>
			<p>{t('title')}</p>
			<div className='oauth__buttons'>
				<Button icon={<GithubButtonIcon />} onClick={onGitHubClick}>
					GitHub
				</Button>
				<Button icon={<GoogleButtonIcon />} onClick={onGoogleClick}>
					Google
				</Button>
				{/*<Button icon={<YandexButtonIcon />} onClick={onYandexClick}>Yandex</Button>*/}
			</div>
		</div>
	)
}

export default OAuthButtons
