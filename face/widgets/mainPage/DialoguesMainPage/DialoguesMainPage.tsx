import MainPageAnyLevel from '../mainPageAnyLevel/MainPageAnyLevel/MainPageAnyLevel'
import MainPageBanner from '../MainPageBanner/MainPageBanner/MainPageBanner'
import MainPageCallToAction from '../MainPageCallToAction/MainPageCallToAction'
import MainPageDemoVideo from '../MainPageDemoVideo/MainPageDemoVideo/MainPageDemoVideo'
import MainPageFaq from '../MainPageFaq/MainPageFaq'
import MainPageFeatures from '../mainPageFeatures/MainPageFeatures/MainPageFeatures'
import MainPageNoTrip from '../mainPageNoTrip/MainPageNoTrip/MainPageNoTrip'
import MainPageScenarios from '../mainPageScenarios/MainPageScenarios/MainPageScenarios'

export default function DialoguesMainPage() {
	return (
		<main className='main-page'>
			{/* Do not forget to use STATE MACHINE FOR COMPONENTS !!! https://zagjs.com/ */}
			<MainPageBanner />
			<MainPageScenarios />
			<MainPageAnyLevel />
			<MainPageDemoVideo />
			<MainPageFeatures />
			<MainPageNoTrip />
			<MainPageCallToAction />
			<MainPageFaq />
		</main>
	)
}
