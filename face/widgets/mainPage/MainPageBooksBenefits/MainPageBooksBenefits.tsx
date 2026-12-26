import { useTranslations } from 'next-intl'
import './MainPageBooksBenefits.scss'

const benefits = ['reading', 'translation', 'vocabulary'] as const

export default function MainPageBooksBenefits() {
	const t = useTranslations('mainPageBooksBenefits')

	return (
		<section className='main-page-books-benefits'>
			<h2 className='main-page-books-benefits__header'>{t('header')}</h2>
			{benefits.map((benefit) => (
				<div className='main-page-books-benefits__row' key={benefit}>
					<h3>{t(`${benefit}.title`)}</h3>
					<p>{t(`${benefit}.text`)}</p>
				</div>
			))}
		</section>
	)
}
