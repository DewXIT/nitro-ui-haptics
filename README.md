# nitro-ui-haptics

[![npm](https://img.shields.io/npm/v/nitro-ui-haptics?cacheSeconds=3600)](https://www.npmjs.com/package/nitro-ui-haptics)
[![CI](https://github.com/DewXIT/nitro-ui-haptics/actions/workflows/ci.yml/badge.svg)](https://github.com/DewXIT/nitro-ui-haptics/actions/workflows/ci.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Haptic feedback for [NitroUI](https://github.com/margelo/nitro-ui) apps on iOS and Android.

<table>
  <tr>
    <th>iOS</th>
    <th>Android</th>
  </tr>
  <tr>
    <td><img src="https://raw.githubusercontent.com/DewXIT/nitro-ui-haptics/main/.github/assets/demo-ios.gif" width="280" alt="Haptics demo on iOS"></td>
    <td><img src="https://raw.githubusercontent.com/DewXIT/nitro-ui-haptics/main/.github/assets/demo-android.gif" width="280" alt="Haptics demo on Android"></td>
  </tr>
</table>

## Install

```sh
bun add nitro-ui-haptics
bun run nitro-ui prepare
```

Then rebuild the native app.

## Use

```tsx
import { Haptics } from 'nitro-ui-haptics'

Haptics.impact('medium')        // 'light' | 'medium' | 'heavy' | 'soft' | 'rigid'
Haptics.notification('success') // 'success' | 'warning' | 'error'
Haptics.selection()
```

## Platform behavior

| Call | iOS | Android |
| --- | --- | --- |
| `impact('light' / 'soft')` | `UIImpactFeedbackGenerator` | `KEYBOARD_TAP` |
| `impact('medium')` | `UIImpactFeedbackGenerator` | `VIRTUAL_KEY` |
| `impact('heavy' / 'rigid')` | `UIImpactFeedbackGenerator` | `LONG_PRESS` |
| `notification('success')` | `UINotificationFeedbackGenerator` | `CONFIRM` (API 30+), else `VIRTUAL_KEY` |
| `notification('warning')` | `UINotificationFeedbackGenerator` | `LONG_PRESS` |
| `notification('error')` | `UINotificationFeedbackGenerator` | `REJECT` (API 30+), else `LONG_PRESS` |
| `selection()` | `UISelectionFeedbackGenerator` | `CLOCK_TICK` |

On Android, feedback plays through the window's `performHapticFeedback`. It follows the user's touch-feedback setting and needs no `VIBRATE` permission. Test haptics on a physical device.

## Compatibility

- NitroUI SDK `0.2.x` with `nitro-core` `1.0.0-alpha` (Nitro v1, `bare` environment). `nitro-core` is a peer dependency, so the library follows the SDK version your app uses.

## Related

More NitroUI modules from [DewXIT](https://dewxit.com): [`nitro-ui-clipboard`](https://github.com/DewXIT/nitro-ui-clipboard) · [`nitro-ui-share`](https://github.com/DewXIT/nitro-ui-share).

## Contributing

Bug reports and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/DewXIT/nitro-ui-haptics/blob/main/CONTRIBUTING.md). The [`example/`](https://github.com/DewXIT/nitro-ui-haptics/tree/main/example) app shows every API in a realistic screen.

## License

[MIT](LICENSE) © [DewXIT](https://dewxit.com) Marcin Falkowski
