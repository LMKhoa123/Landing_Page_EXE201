export {}

declare global {
	interface SpeechRecognitionEvent extends Event {
		readonly results: ArrayLike<{ 0: { transcript: string } }>
	}

	interface SpeechRecognition {
		lang: string
		interimResults: boolean
		maxAlternatives: number
		start: () => void
		stop: () => void
		onresult: ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => void) | null
		onend: ((this: SpeechRecognition, ev: Event) => void) | null
		onerror: ((this: SpeechRecognition, ev: Event) => void) | null
	}

	interface Window {
		SpeechRecognition?: new () => SpeechRecognition
		webkitSpeechRecognition?: new () => SpeechRecognition
	}
}

