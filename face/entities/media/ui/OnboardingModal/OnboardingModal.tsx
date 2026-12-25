'use client'

import React, { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import Button from '@/shared/ui/formRelated/buttons/Button/Button'
import Modal from '@/shared/ui/Modal/Modal'
import ModalHeaderAndContent from '@/shared/ui/Modal/ModalHeaderAndContent'
import { filesUrls } from '@/shared/utils/filesUrls'
import { localStorageManager } from '@/shared/utils/localStorageManager'
import './OnboardingModal.scss'

function OnboardingModal() {
	const tMedia = useTranslations('mediaUi')
	const title = tMedia('wordTranslation')
	const [isModalOpen, setIsModalOpen] = useState(false)

	useEffect(() => {
		if (localStorageManager.onboarding.shouldShow()) {
			setIsModalOpen(true)
		}
	}, [])

	const handleClose = () => {
		setIsModalOpen(false)
	}

	const handleDoNotShowAgain = () => {
		localStorageManager.onboarding.hide()
		handleClose()
	}

	return (
		<Modal isOpen={isModalOpen} close={handleClose} extraClass='onboarding-modal' aria-label={title}>
			<ModalHeaderAndContent header={title}>
				<div>
					<p>{tMedia('onboardingHint')}</p>
					<video
						src={filesUrls.onboardingModal.selectedWord}
						className='onboarding-modal__video'
						autoPlay
						muted
						loop
					/>
					<Button onClick={handleDoNotShowAgain} extraClass='mt-20'>
						{tMedia('hideAgain')}
					</Button>
				</div>
			</ModalHeaderAndContent>
		</Modal>
	)
}

export default OnboardingModal
