import Emitter from './Emitter'

import { gsap } from 'gsap/gsap-core'

class Ticker {
  /**
   * Constructor
   */
  constructor () {
    this.callbacks = []

    this.delta = 0
  }

  /**
   * Init
   */
  init () {
    gsap.ticker.add(this.tick.bind(this))
  }

  /**
   * Tick
   */
  tick(time, delta) {
    this.delta = delta

    // Swap the queue before running it. The old version `delete`d entries, which
    // left holes and never shrank the array, so every frame iterated an ever-growing
    // list (one entry per scroll event) — scrolling got slower the longer you scrolled.
    const queue = this.callbacks
    this.callbacks = []
    for (let i = 0; i < queue.length; i++) {
      queue[i].callback.apply(queue[i].context)
    }

    Emitter.emit('tick', time * 1000)
  }

  /**
   * Next tick
   */
  nextTick (callback, context) {
    this.callbacks.push({
      callback,
      context
    })
  }
}

export default new Ticker()
