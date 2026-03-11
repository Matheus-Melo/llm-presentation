import { makeScene2D, Node, Rect, Txt } from '@motion-canvas/2d'
import { all, beginSlide, createRef, Vector2 } from '@motion-canvas/core'

export default makeScene2D(function* (view) {
	view.fill('#222323')
	view.fontFamily('Fira Code')
	view.fontSize(200)

	const human = createRef<Txt>()

	const child = createRef<Txt>()

	const adult = createRef<Txt>()

	const lion = createRef<Txt>()

	const elephant = createRef<Txt>()

	const animals = createRef<Rect>()
	const people = createRef<Rect>()

	const animalLabel = createRef<Txt>()
	const humanLabel = createRef<Txt>()

	view.add(
		<Rect size={[1500, 700]} ref={animals} stroke="white" lineWidth={3} end={0}>
			<Rect
				size={600}
				x={-400}
				ref={people}
				stroke="white"
				lineWidth={3}
				end={0}
			>
				<Txt
					opacity={0}
					ref={human}
					text="🧑"
					// position={new Vector2(100).rotate(120 * 0)}
					x={400}
				/>
				<Txt
					opacity={0}
					ref={child}
					text="🧒"
					position={new Vector2([0, -150]).rotate(120 * 1)}
				/>
				<Txt
					opacity={0}
					ref={adult}
					text="🧑‍🦱"
					position={new Vector2([0, -150]).rotate(120 * 2)}
				/>

				<Txt
					ref={humanLabel}
					text={'Humano'}
					y={200}
					fill="#0000"
					stroke="white"
					lineWidth={0}
					fontSize={100}
				/>
			</Rect>
			<Node x={400}>
				<Txt
					ref={animalLabel}
					text={'Animal'}
					y={200}
					fill="#0000"
					stroke="white"
					lineWidth={0}
					fontSize={100}
				/>
				<Txt opacity={0} ref={lion} text="🦁" x={150} />
				<Txt opacity={0} ref={elephant} text="🐘" x={-150} />
			</Node>
		</Rect>,
	)

	yield* human().opacity(1, 1)

	yield* beginSlide('🦁')
	yield* lion().opacity(1, 1)

	yield* beginSlide('🐘')
	yield* elephant().opacity(1, 1)

	// animal
	yield* beginSlide('🐾')
	yield* animalLabel().lineWidth(3, 1)

	// adult
	yield* beginSlide('🧑‍🦱')
	yield* adult().opacity(1, 1)

	// child
	yield* beginSlide('🧒')
	yield* child().opacity(1, 1)

	// human
	yield* beginSlide('🧑')
	yield* all(
		human().position(new Vector2([0, -150]).rotate(120 * 0), 1),
		humanLabel().lineWidth(3, 1),
		people().end(1, 1),
	)

	yield* beginSlide('🐕')
	yield* animals().end(1, 1)

	const tree = createRef<Txt>()
	view.add(<Txt opacity={0} ref={tree} text="🌳?" fill="white" x={600} />)

	yield* beginSlide('🌳')
	yield* all(
		tree().opacity(1, 1),
		animals().x(-1900, 3),
		tree().position(0, 3),
		tree().fontSize(400, 3),
	)

	yield* beginSlide('🧠')
	yield* tree().text('🧠', 1)

	yield* beginSlide('👅')
	yield* tree().fontSize(200, 1)
	yield* tree().text('🧠 Linguagem', 1).to('👅 Linguagem', 0.1)

	yield* beginSlide('🙋')
	yield* tree().text('👅 = 🙋', 1)

	yield* beginSlide('❌')
})
