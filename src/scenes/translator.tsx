import { makeScene2D, Txt, Line, Node } from '@motion-canvas/2d'
import {
	createRef,
	Vector2,
	all,
	beginSlide,
	easeOutCubic,
	fadeTransition,
} from '@motion-canvas/core'

export default makeScene2D(function* (view) {
	view.fill('#222323')
	view.fontFamily('Fira Code')
	view.fontSize(100)

	// emoji
	const bodies = {
		'☀️': <Txt fill="white" text="☀️" position={new Vector2(-650, -300)} />,
		'🌙': <Txt fill="white" text="🌙" position={new Vector2(-500, -100)} />,
	}

	// portuguese
	const sol = <Txt fill="white" text="sol" position={new Vector2(-500, -150)} />
	const lua = <Txt fill="white" text="lua" position={new Vector2(-350, 50)} />

	// english
	const sun = <Txt fill="white" text="sun" position={new Vector2(-100, -200)} />
	const moon = <Txt fill="white" text="moon" position={new Vector2(50, 0)} />

	// japanese
	const taiyo = (
		<Txt fill="white" text="太陽" position={new Vector2(250, -150)} />
	)
	const tsuki = <Txt fill="white" text="月" position={new Vector2(400, 50)} />

	// russian
	const solnce = (
		<Txt fill="white" text="солнце" position={new Vector2(650, -200)} />
	)
	const luna = <Txt fill="white" text="луна" position={new Vector2(800, 0)} />

	view.add(bodies['☀️'])
	view.add(bodies['🌙'])
	view.add(sol)
	view.add(lua)
	view.add(sun)
	view.add(moon)
	view.add(taiyo)
	view.add(tsuki)
	view.add(solnce)
	view.add(luna)

	yield* fadeTransition(1)

	yield* beginSlide('🏹')

	const arrows: Line[] = []

	function makeArrow(a: Node, b: Node, color: string) {
		const ref = createRef<Line>()

		view.add(
			<Line
				ref={ref}
				points={[a.position(), b.position()]}
				lineWidth={6}
				stroke={color}
				end={0}
			/>,
		)

		arrows.push(ref()!)
	}

	makeArrow(bodies['☀️'], bodies['🌙'], 'cyan')
	makeArrow(sol, lua, 'cyan')
	makeArrow(sun, moon, 'cyan')
	makeArrow(taiyo, tsuki, 'cyan')
	makeArrow(solnce, luna, 'cyan')

	yield* all(...arrows.map((a) => a.end(1, 1, easeOutCubic)))

	yield* beginSlide('❓')

	// emoji
	const questionEmoji = <Txt fill="white" text="❓" opacity={0} />
	// question words
	const perguntas = <Txt fill="white" text="perguntas" opacity={0} />
	const questions = <Txt fill="white" text="questions" opacity={0} />
	const shitsumon = <Txt fill="white" text="質問" opacity={0} />
	const voprosy = <Txt fill="white" text="вопросы" opacity={0} />

	view.add(perguntas)
	view.add(questions)
	view.add(shitsumon)
	view.add(voprosy)
	view.add(questionEmoji)

	const relation = new Vector2([-50, 400])

	perguntas.position(sol.position().add(relation))
	questions.position(sun.position().add(relation))
	shitsumon.position(taiyo.position().add(relation))
	voprosy.position(solnce.position().add(relation))
	questionEmoji.position(bodies['☀️'].position().add(relation))

	yield* all(
		sol.opacity(0.2, 1),
		lua.opacity(0.2, 1),
		sun.opacity(0.2, 1),
		moon.opacity(0.2, 1),
		taiyo.opacity(0.2, 1),
		tsuki.opacity(0.2, 1),
		solnce.opacity(0.2, 1),
		luna.opacity(0.2, 1),
		bodies['☀️'].opacity(0.2, 1),
		bodies['🌙'].opacity(0.2, 1),
		...arrows.map((a) => a.opacity(0.2, 0.8)),
	)

	arrows.filter(() => false)

	makeArrow(bodies['☀️'], questionEmoji, '#ff003e')
	makeArrow(sol, perguntas, '#ff003e')
	makeArrow(sun, questions, '#ff003e')
	makeArrow(taiyo, shitsumon, '#ff003e')
	makeArrow(solnce, voprosy, '#ff003e')

	yield* all(...arrows.map((a) => a.end(1, 1, easeOutCubic)))

	yield* all(
		perguntas.opacity(1, 1),
		questions.opacity(1, 1),
		shitsumon.opacity(1, 1),
		voprosy.opacity(1, 1),
		questionEmoji.opacity(1, 1),
	)

	yield* beginSlide('❌')
	yield* beginSlide('❌')
	yield* beginSlide('❌')
	yield* beginSlide('❌')
})
