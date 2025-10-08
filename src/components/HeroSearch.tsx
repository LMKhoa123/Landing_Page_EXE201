import { useEffect, useMemo, useRef, useState } from 'react'

type SearchParams = {
	location: string
	type: string
	price: string
}

type HeroSearchProps = {
	backgroundImage?: string
	tabs?: string[]
	activeTabDefault?: string
	trending?: string[]
	onSearch?: (params: SearchParams) => void
}

// Inline icons
const IconSearch = () => (
	<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
		<path fill="currentColor" d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-1.06 1.06l.27.28v.79l4.25 4.25a1 1 0 0 0 1.41-1.41L15.5 14Zm-4 0A4.5 4.5 0 1 1 12 5a4.5 4.5 0 0 1-4.5 4.5Z" />
	</svg>
)
const IconMic = () => (
	<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
		<path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z" />
	</svg>
)
const IconUser = () => (
	<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
		<path fill="currentColor" d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-5 0-9 2.5-9 5.5V22h18v-2.5C21 16.5 17 14 12 14Z" />
	</svg>
)
const IconMenu = () => (
	<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
		<path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
	</svg>
)
const IconChevronDown = () => (
	<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
		<path fill="currentColor" d="M7 10l5 5 5-5z" />
	</svg>
)

export default function HeroSearch({
	backgroundImage =
		"src/assets/background.png",
	tabs = ['Mua', 'Thuê', 'Kết nối bạn ở ghép', 'Thương mại'],
	activeTabDefault = 'Thuê',
	trending = ['S7.02', 'S10.01', 'Masteri', 'Origami', 'Rainbow'],
	onSearch,
}: HeroSearchProps) {
	const [activeTab, setActiveTab] = useState(
		tabs.includes(activeTabDefault) ? activeTabDefault : tabs[0]
	)
	const [location, setLocation] = useState('')
	const [type, setType] = useState('')
	const [price, setPrice] = useState('')
	const [listening, setListening] = useState(false)
	const recRef = useRef<SpeechRecognition | null>(null)

	type SRConstructor = (new () => SpeechRecognition) | null
	const SpeechRecognitionCtor = useMemo<SRConstructor>(() => {
		if (typeof window === 'undefined') return null
		return window.SpeechRecognition || window.webkitSpeechRecognition || null
	}, [])

	useEffect(() => {
		if (!SpeechRecognitionCtor) return
		const rec = new SpeechRecognitionCtor()
		rec.lang = 'vi-VN'
		rec.interimResults = false
		rec.maxAlternatives = 1
		rec.onresult = (e: SpeechRecognitionEvent) => {
			const transcript = e.results[0][0].transcript
			setLocation(transcript)
		}
		rec.onend = () => setListening(false)
		rec.onerror = () => setListening(false)
		recRef.current = rec
	}, [SpeechRecognitionCtor])

	const startVoice = () => {
		if (!recRef.current) return
		try {
			setListening(true)
			recRef.current.start()
		} catch {
			setListening(false)
		}
	}

	const submit = (e?: React.FormEvent) => {
		e?.preventDefault()
		onSearch?.({ location, type, price })
		if (!onSearch) console.log({ location, type, price, activeTab })
	}

	return (
		<section className="relative min-h-[78vh] w-screen text-white overflow-hidden">
			<div
				className="absolute inset-0 bg-cover bg-center saturate-105 "
				style={{
					backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.45) 0%, rgba(0,0,0,.25) 40%, rgba(0,0,0,.6) 100%), url(${backgroundImage})`,
				}}
			/>

			<header className="relative z-10 flex items-center justify-between py-5 px-8" aria-label="Site header">
				<div className="font-extrabold text-[22px] tracking-[.2px]">V‑Living</div>
				<div className="flex items-center gap-3">
					<button className="inline-flex items-center gap-2 bg-transparent/20 text-white border border-white px-5 py-2 rounded-full backdrop-blur-[2px]" aria-label="Danh sách dịch vụ">
						Danh sách dịch vụ
						<span className="ml-2 bg-[#f7c600] text-black font-bold rounded-full px-2 py-[2px] text-[12px] border border-[#ffe680]" aria-label="free">FREE</span>
					</button>
					<button className="inline-flex items-center justify-center text-white bg-black/35 border border-white/25 rounded-[10px] px-3 py-2" aria-label="Tài khoản">
						<IconUser />
					</button>
					<button className="inline-flex items-center justify-center text-white bg-black/35 border border-white/25 rounded-[10px] px-3 py-2" aria-label="Mở menu">
						<IconMenu />
					</button>
				</div>
			</header>

					<div className="relative z-10 max-w-[1120px] mx-auto mt-20 md:mt-24 pb-10 px-5">
						<h1 className="text-center font-bold tracking-tight leading-tight text-5xl md:text-3xl lg:text-[38px] mb-5">
					Tìm kiếm hàng nghìn căn hộ tốt tại V‑Living
				</h1>

						<nav className="flex justify-center gap-10 mt-1 mb-3" aria-label="Chế độ tìm kiếm">
							{tabs.map((t) => (
								<button
									key={t}
									className="group flex flex-col items-center gap-2 px-1 py-2 font-semibold"
									aria-pressed={t === activeTab}
									onClick={() => setActiveTab(t)}
								>
									<span className={`${t === activeTab ? 'text-white' : 'text-white/85 group-hover:text-white'}`}>{t}</span>
									<span className={`${t === activeTab ? 'block h-[3px] w-16 bg-white rounded-full' : 'hidden'}`} />
								</button>
							))}
						</nav>

						<form className="my-4 mx-auto max-w-[860px]" role="search" onSubmit={submit}>
					<div className="relative">
						<div className="flex justify-between bg-white/95 rounded-[38px] p-2 pr-28 shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
							<input
								className="px-6 py-4 text-[16px] text-neutral-800 rounded-[30px] outline-none bg-transparent "
								type="text"
								placeholder="Tìm theo vị trí"
								aria-label="Tìm theo vị trí"
								value={location}
								onChange={(e) => setLocation(e.target.value)}
							/>

							

							<label className="relative">
                                <div className="hidden md:inline-block w-px h-8 bg-black/10 self-center align-middle" />
								<span className="sr-only ">Loại căn hộ</span>
								<select className="appearance-none bg-transparent pr-2 pl-4 py-3 text-[15px] text-neutral-500 outline-none " value={type} onChange={(e) => setType(e.target.value)}>
									<option value="" className='hidden '>Loại căn hộ</option>
									<option>Studio</option>
									<option>1 phòng ngủ</option>
									<option>2 phòng ngủ</option>
									<option>3+ phòng ngủ</option>
								</select>
								<span className="pointer-events-none absolute right-[50px] top-[45%] -translate-y-1/2 text-neutral-500 ">
									<IconChevronDown />
								</span>
<div className='pl-10 inline-block'>

</div>
                                  <div className="hidden md:inline-block w-px h-8 bg-black/10 self-center align-middle " />
                                  
							</label>

							

							<label className="relative mr-24">
								<span className="sr-only inline-block ">Giá</span>
								<select className="appearance-none bg-transparent pr-8  py-3 text-[15px] text-neutral-500 outline-none " value={price} onChange={(e) => setPrice(e.target.value)}>
									<option value="" className='hidden'>Giá</option>
									<option>{'< 5 triệu'}</option>
									<option>5 - 10 triệu</option>
									<option>10 - 20 triệu</option>
									<option>{'> 20 triệu'}</option>
								</select>
								<span className="pointer-events-none absolute right-[60px] top-[45%] -translate-y-1/2 text-neutral-500 ">
									<IconChevronDown />
								</span>
							</label>
						</div>

						{/* Mic inside input area */}
									<button
							type="button"
										className={`absolute right-20 top-1/2 -translate-y-1/2 rounded-full w-14 h-14 p-0 inline-flex items-center justify-center text-black bg-[#ffd400] ${
								listening ? 'ring-2 ring-white/70' : ''
							}`}
							aria-pressed={listening}
							aria-label="Tìm kiếm bằng giọng nói"
							onClick={startVoice}
							title={SpeechRecognitionCtor ? 'Nhấn để nói' : 'Trình duyệt không hỗ trợ voice'}
							disabled={!SpeechRecognitionCtor}
						>
							<IconMic />
						</button>

						{/* Big search button overlapping */}
									<button
							type="submit"
							className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full w-14 h-14 p-0 inline-flex items-center justify-center bg-[#f7c600] text-black  "
							aria-label="Tìm kiếm"
						>
							<IconSearch />
						</button>
					</div>
				</form>

				<div className="flex justify-center  items-center gap-3 mt-3" aria-label="Xu hướng tìm kiếm">
					<span className="opacity-80">Xu hướng tìm kiếm –</span>
					<div className="flex gap-2 flex-wrap">
						{trending.map((tag) => (
							<button
  key={tag}
  type="button"
  className="bg-[rgba(89,98,68,0.6)] text-white rounded-full px-4 py-2 hover:brightness-110"
  onClick={() => setLocation(tag)}
>
  {tag}
</button>

						))}
					</div>
				</div>
			</div>
		</section>
	)
}

