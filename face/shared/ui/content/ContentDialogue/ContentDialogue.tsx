import InlineMarkdownOrChildren from '@/shared/ui/content/InlineMarkdownOrChildren/InlineMarkdownOrChildren'
import SpeechBubble from '../../SpeechBubble/SpeechBubble'
import './ContentDialogue.scss'

export type ContentDialogueProps = { lines: { speaker: 'a' | 'b'; text: string }[] }

export default function ContentDialogue({ lines }: ContentDialogueProps) {
	return (
		<ol className='content-dialogue'>
			{lines.map(({ speaker, text }, index) => (
				<li className={`content-dialogue__line content-dialogue__line--${speaker}`} key={index}>
					<img
						src={`/images/lessons/speaker-${speaker}.png`}
						alt={speaker.toUpperCase()}
						width={60}
						height={60}
					/>
					<SpeechBubble size='middle' theme='white' tipDirection='left' extraClass='content-dialogue__bubble'>
						<InlineMarkdownOrChildren>{text}</InlineMarkdownOrChildren>
					</SpeechBubble>
				</li>
			))}
		</ol>
	)
}
