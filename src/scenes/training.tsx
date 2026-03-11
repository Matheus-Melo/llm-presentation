import { makeScene2D, Node, Rect, Txt } from '@motion-canvas/2d'
import {
	all,
	beginSlide,
	cancel,
	createRef,
	createSignal,
	easeInCubic,
	easeOutCubic,
	linear,
	loop,
	PlaybackState,
	ThreadGenerator,
	usePlayback,
	useRandom,
	Vector2,
	waitFor,
	waitUntil,
} from '@motion-canvas/core'
import starry from './starry.glsl'

export function* loopUntilSlide(
	name: string,
	slideLoop: () => ThreadGenerator,
): ThreadGenerator {
	const loopTask = yield loop(Infinity, slideLoop)

	if (usePlayback().state != PlaybackState.Presenting) {
		yield* waitUntil(name)
	}
	yield* beginSlide(name)

	cancel(loopTask)
}

export default makeScene2D(function* (view) {
	view.fill('#222323')
	view.fontFamily('Fira Code')
	view.fontSize(200)

	const earth = createRef<Txt>()
	view.add(<Txt ref={earth} text="🌎" fontSize={600} zIndex={20} />)

	view.add(
		<Rect
			size={[1920, 1080]}
			shaders={starry}
			zIndex={-1}
			opacity={() => earth().scale().x}
		/>,
	)

	const flow = createSignal(1)

	function* animateBook(index: number, book: Txt): ThreadGenerator {
		const angle = index * 36
		const duration = useRandom().nextFloat(3, 5)

		yield book.position(0)
		yield book.opacity(1)
		yield book.scale(1)

		yield* all(
			book.position(new Vector2(400).rotate(angle), duration),
			book.opacity(0, duration, easeInCubic),
			book.scale(0, duration),
		)

		if (flow() > 0.5) {
			yield* animateBook(index, book)
		}
	}

	const books: Txt[] = []

	const BOOK_COUNT = 10

	const booksContainer = createRef<Node>()
	view.add(<Node ref={booksContainer} />)

	for (let i = 0; i < BOOK_COUNT; i++) {
		const book = <Txt text="📖" />

		booksContainer().add(book)

		books.push(book as Txt)
	}

	yield* loopUntilSlide('📚', function* () {
		yield* all(...books.map((book, i) => animateBook(i, book)))
	})

	yield flow(0)
	yield* booksContainer().opacity(0, 2)

	yield booksContainer().remove()

	yield* beginSlide('🤖')

	const robot = createRef<Txt>()
	view.add(<Txt ref={robot} text="🤖" fontSize={400} zIndex={10} />)
	yield* all(earth().scale(0, 1), robot().y(-300, 1))

	// conveyor container
	const belt = createRef<Node>()

	view.add(<Node ref={belt} y={600} />)

	const SPACING = 300

	for (let i = 0; i < BOOK_COUNT; i++) {
		belt().add(<Txt text="📖" x={i * SPACING - 1200} opacity={0.9} />)
	}

	yield belt().y(200, 3, easeOutCubic)
	yield* loopUntilSlide('🐾,🍓,🚓', function* () {
		yield* belt().x(-SPACING, 0.35, linear)
		yield belt().x(0)
	})

	yield* belt().x(-2600, 2, linear)

	function* associationBurst(
		view: Node,
		robot: Txt,
		emojis: string[],
		angle: number,
		toNumbers = false,
	): ThreadGenerator {
		const items: Txt[] = []

		for (let i = 0; i < emojis.length; i++) {
			const item = (
				<Txt
					text={emojis[i]}
					position={() => robot.position()}
					opacity={0}
					scale={0.8}
					fill="white"
				/>
			) as Txt

			view.add(item)
			items.push(item)
		}

		yield* all(...items.map((item) => item.opacity(1, 0.3)))

		yield* all(
			...items.map((item, i) =>
				item.position(
					() =>
						robot.position().add(new Vector2(500).rotate(angle + (i - 1) * 15)),
					2,
				),
			),
			...items.map((item) => item.scale(1.2, 2)),
		)

		if (toNumbers) {
			yield* all(
				...items.map((item) =>
					item.text(
						`${Math.floor(Math.random() * 9)}.${Math.floor(
							Math.random() * 9,
						)}${Math.floor(Math.random() * 9)}`,
						0.5,
					),
				),
			)
		}
	}

	const firstBursts = <Node />

	view.add(firstBursts)

	const secondBursts = <Node />

	view.add(secondBursts)

	yield* associationBurst(firstBursts, robot(), ['🐶', '🐱', '🐰'], -45)
	// yield* beginSlide('🐾')

	yield* associationBurst(firstBursts, robot(), ['🍎', '🍌', '🍇'], 45)
	// yield* beginSlide('🍓')

	yield* associationBurst(firstBursts, robot(), ['🚗', '🚲', '✈️'], 135)
	yield* beginSlide('[🐾,🍓,🚓]')

	yield* firstBursts.opacity(0, 1)
	firstBursts.remove()

	yield* associationBurst(secondBursts, robot(), ['🐶', '🐱', '🐰'], -45, true)
	// yield* beginSlide('[🐾]')

	yield* associationBurst(secondBursts, robot(), ['🍎', '🍌', '🍇'], 45, true)
	// yield* beginSlide('[🍓]')

	yield* associationBurst(secondBursts, robot(), ['🚗', '🚲', '✈️'], 135, true)
	yield* beginSlide('❌')

	yield* secondBursts.opacity(0, 1)
	secondBursts.remove()

	yield* robot().opacity(0, 1)
})
