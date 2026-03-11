import { makeScene2D, Circle, Txt, Node, Rect } from '@motion-canvas/2d'
import {
	all,
	beginSlide,
	createRef,
	easeOutBack,
	fadeTransition,
	Vector2,
} from '@motion-canvas/core'

import starry from './starry.glsl'

export default makeScene2D(function* (view) {
	view.fill('#222323')
	view.fontFamily('Fira Code')
	view.fontSize(200)

	// clusters
	const animalsCluster = createRef<Circle>()
	const fruitsCluster = createRef<Circle>()
	const vehiclesCluster = createRef<Circle>()

	// animals
	const cat = createRef<Txt>()
	const dog = createRef<Txt>()
	const rabbit = createRef<Txt>()

	// fruits
	const apple = createRef<Txt>()
	const banana = createRef<Txt>()
	const grapes = createRef<Txt>()

	// vehicles
	const plane = createRef<Txt>()
	const car = createRef<Txt>()
	const bike = createRef<Txt>()

	const clustersContainer = createRef<Node>()
	view.add(
		<Node ref={clustersContainer}>
			{/* clusters */}
			<Circle
				ref={animalsCluster}
				size={600}
				stroke="white"
				lineWidth={3}
				end={0}
				x={-500}
				y={200}
			/>
			<Circle
				ref={fruitsCluster}
				size={600}
				stroke="white"
				lineWidth={3}
				end={0}
				y={-200}
			/>
			<Circle
				ref={vehiclesCluster}
				size={600}
				stroke="white"
				lineWidth={3}
				end={0}
				x={500}
				y={200}
			/>

			{/* animals */}
			<Txt ref={cat} text="🐱" x={-700} y={-300} />
			<Txt ref={dog} text="🐶" x={500} y={-400} />
			<Txt ref={rabbit} text="🐰" x={300} y={400} />

			{/* fruits */}
			<Txt ref={apple} text="🍎" x={-600} y={350} />
			<Txt ref={banana} text="🍌" x={700} y={-200} />
			<Txt ref={grapes} text="🍇" x={-400} y={150} />

			{/* vehicles */}
			<Txt ref={plane} text="✈️" x={700} y={350} />
			<Txt ref={car} text="🚗" x={-100} y={-450} />
			<Txt ref={bike} text="🚲" x={100} y={100} />
		</Node>,
	)

	yield* fadeTransition(1)

	// group items into clusters
	yield* beginSlide('🔺')

	const animals = [cat, dog, rabbit]
	const fruits = [apple, banana, grapes]
	const vehicles = [plane, car, bike]

	yield* all(
		...animals.map((item, i) =>
			item().position(
				() =>
					animalsCluster()
						.position()
						.add(new Vector2([0, -150]).rotate((360 / animals.length) * i)),
				1,
			),
		),

		...fruits.map((item, i) =>
			item().position(
				() =>
					fruitsCluster()
						.position()
						.add(new Vector2([0, -150]).rotate((360 / fruits.length) * i)),
				1,
			),
		),

		...vehicles.map((item, i) =>
			item().position(
				() =>
					vehiclesCluster()
						.position()
						.add(new Vector2([0, -150]).rotate((360 / vehicles.length) * i)),
				1,
			),
		),
	)

	// draw clusters
	yield* beginSlide('⭕')
	yield* all(
		animalsCluster().end(1, 1),
		fruitsCluster().end(1, 1),
		vehiclesCluster().end(1, 1),
	)

	yield* beginSlide('🌎')
	const earth = createRef<Txt>()
	view.add(<Txt ref={earth} text="🌎" scale={0} fontSize={600} />)

	view.add(
		<Rect
			size={[1920, 1080]}
			shaders={starry}
			zIndex={-1}
			opacity={() => earth().scale().x}
		/>,
	)

	yield* all(
		earth().scale(1, 2, easeOutBack),
		fruitsCluster().position(new Vector2([0, -400]).rotate(0 * 120), 2),
		vehiclesCluster().position(new Vector2([0, -400]).rotate(1 * 120), 2),
		animalsCluster().position(new Vector2([0, -400]).rotate(2 * 120), 2),
		clustersContainer().rotation(180, 2),
		clustersContainer().scale(0, 2),
		view.fill('black', 3),
	)

	yield* beginSlide('❌')
})
