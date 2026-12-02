# nitro-ui-haptics example

A NitroUI app that uses `Haptics` the way real apps do: a like button (`impact('light')`), a quantity stepper (`selection()`), checkout success and error (`notification`), and a drop zone (`impact('heavy')`). A toast shows each call.

The library is installed from `../package`. After changing it, run `bun run example:sync` from the repository root and rebuild.

```sh
bun install
bun run start                          # dev server; press a or i to build and open
bun run android --device <adb-serial>
DEVELOPER_DIR=/Applications/Xcode-27.app/Contents/Developer bun run ios --device <simulator-udid>
```
