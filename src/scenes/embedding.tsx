import { makeScene2D, Txt, Line } from '@motion-canvas/2d'
import {
	createRef,
	Vector2,
	all,
	beginSlide,
	easeOutCubic,
	useRandom,
} from '@motion-canvas/core'

export default makeScene2D(function* (view) {
	view.fill('#222323')
	view.fontFamily('Fira Code')
	view.fontSize(200)

	const random = useRandom()

	// helpers
	function randomOffset(radius: number) {
		return new Vector2(radius).rotate(random.nextFloat(0, 360))
	}

	function makeCluster(center: Vector2, emojis: string[]) {
		return emojis.map((emoji) => {
			const item = (
				<Txt
					text={emoji}
					position={center.add(randomOffset(200))}
					opacity={0}
				/>
			)
			view.add(item)
			return item as Txt
		})
	}

	// cluster centers
	const animalsCenter = new Vector2(-500, 200)
	const fruitsCenter = new Vector2(200, -200)
	const vehiclesCenter = new Vector2(500, 250)

	const animals = makeCluster(animalsCenter, ['🐱', '🐶', '🐰'])
	const fruits = makeCluster(fruitsCenter, ['🍎', '🍌', '🍇'])
	const vehicles = makeCluster(vehiclesCenter, ['🚗', '🚲', '✈️'])

	// analogy emojis
	const man = <Txt text="👨" position={new Vector2(-350, -250)} opacity={0} />
	const woman = <Txt text="👩" position={new Vector2(-400, 0)} opacity={0} />
	const king = <Txt text="🤴" position={new Vector2(250, 100)} opacity={0} />
	const queen = <Txt text="👸" position={new Vector2(200, 350)} opacity={0} />

	view.add(man)
	view.add(woman)
	view.add(king)
	view.add(queen)

	// background noise emojis
	const noise: Txt[] = []
	const extras = ['🐟', '🌳', '🍓', '🚀', '📚', '🐢', '🍉', '🚌']

	for (let i = 0; i < extras.length; i++) {
		const item = (
			<Txt
				text={extras[i]}
				position={new Vector2(random.nextFloat(-600, 600)).rotate(
					random.nextFloat(0, 360),
				)}
				opacity={0}
			/>
		)
		view.add(item)
		noise.push(item as Txt)
	}

	// show everything
	yield* all(
		...animals.map((x) => x.opacity(1, 1)),
		...fruits.map((x) => x.opacity(1, 1)),
		...vehicles.map((x) => x.opacity(1, 1)),
		...noise.map((x) => x.opacity(0.5, 1)),
		man.opacity(1, 1),
		woman.opacity(1, 1),
		king.opacity(1, 1),
		queen.opacity(1, 1),
	)

	yield* beginSlide('👑')

	// fade everything except analogy
	yield* all(
		...animals.map((x) => x.opacity(0.05, 1)),
		...fruits.map((x) => x.opacity(0.05, 1)),
		...vehicles.map((x) => x.opacity(0.05, 1)),
		...noise.map((x) => x.opacity(0.1, 1)),
	)

	yield* beginSlide('🏹')

	// vector arrows
	const manToKing = createRef<Line>()
	const womanToQueen = createRef<Line>()

	view.add(
		<Line
			ref={manToKing}
			points={[man.position(), king.position()]}
			lineWidth={6}
			stroke="cyan"
			end={0}
		/>,
	)

	view.add(
		<Line
			ref={womanToQueen}
			points={[woman.position(), queen.position()]}
			lineWidth={6}
			stroke="cyan"
			end={0}
		/>,
	)

	yield* all(
		manToKing().end(1, 1, easeOutCubic),
		womanToQueen().end(1, 1, easeOutCubic),
	)

	yield* beginSlide('🏹🏹')

	const manToWoman = createRef<Line>()
	const kingToQueen = createRef<Line>()

	view.add(
		<Line
			ref={manToWoman}
			points={[man.position(), woman.position()]}
			lineWidth={6}
			stroke="orange"
			end={0}
		/>,
	)

	view.add(
		<Line
			ref={kingToQueen}
			points={[king.position(), queen.position()]}
			lineWidth={6}
			stroke="orange"
			end={0}
		/>,
	)

	yield* all(manToWoman().end(1, 1), kingToQueen().end(1, 1))

	yield* beginSlide('analogy-complete')
})
