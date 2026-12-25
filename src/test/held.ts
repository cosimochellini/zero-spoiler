export interface Held<T> {
  promise: Promise<T>
  release: () => void
}

/** A step of the test that waits until it is released. */
export function held<T>(value: T): Held<T> {
  const line = new EventTarget()
  const promise = new Promise<T>((resolve) => {
    line.addEventListener('release', () => {
      resolve(value)
    })
  })
  return {
    promise,
    release: () => {
      line.dispatchEvent(new Event('release'))
    },
  }
}
