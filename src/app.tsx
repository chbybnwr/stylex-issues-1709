import * as stylex from '@stylexjs/stylex'
import { defineComponent, ref } from 'vue'

const styles = stylex.create({
  foo: (color, backgroundColor) => ({
    color,
    backgroundColor,
  }),
})

export const App = defineComponent(() => {
  const color = ref('green')
  const backgroundColor = ref('yellow')

  function onColorInput(event: Event) {
    if (event.target instanceof HTMLInputElement) {
      color.value = event.target.value
    }
  }

  function onBackgroundColorInput(event: Event) {
    if (event.target instanceof HTMLInputElement) {
      backgroundColor.value = event.target.value
    }
  }

  return () => (
    <div>
      <ul>
        <li>
          idiomatic
          <div
            style={{
              color: color.value,
              backgroundColor: backgroundColor.value,
            }}
          >
            Lorem ipsum
          </div>
        </li>
        <li>
          stylex.props
          <div
            {...stylex.props(
              styles.foo(
                color.value,
                backgroundColor.value,
                //
              ),
            )}
          >
            Lorem ipsum
          </div>
        </li>
        <li>
          stylex.attrs
          <div
            {...stylex.attrs(
              styles.foo(
                color.value,
                backgroundColor.value,
                //
              ),
            )}
          >
            Lorem ipsum
          </div>
        </li>
      </ul>
      <hr />
      <ul>
        <li>
          <div>color</div>
          <input
            type="color"
            onInput={onColorInput}
            value={color.value}
            //
          />
        </li>
        <li>
          <div>backgroundColor</div>
          <input
            type="color"
            onInput={onBackgroundColorInput}
            value={backgroundColor.value}
            //
          />
        </li>
      </ul>
    </div>
  )
})
