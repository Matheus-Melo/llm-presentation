import { makeProject } from '@motion-canvas/core'

import './global.css'

import slides from './scenes/slides?scene'
import cluster from './scenes/cluster?scene'
import training from './scenes/training?scene'
import embedding from './scenes/embedding?scene'
import translator from './scenes/translator?scene'

export default makeProject({
	experimentalFeatures: true,
	scenes: [slides, cluster, training, embedding, translator],
})
