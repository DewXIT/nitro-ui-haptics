// Test screen for nitro-ui-haptics. Every button calls the API and prints the result in the status line.
import { useMemo, useState } from 'react'
import { TapGestureRecognizer, Text, View } from 'nitro-ui-renderer'
import { Haptics } from 'nitro-ui-haptics'

function Button({ label, onPress }: { label: string; onPress: () => void }) {
  const tap = useMemo(() => {
    const recognizer = new TapGestureRecognizer()
    recognizer.onTap = () => onPress()
    return recognizer
  }, [onPress])
  return (
    <Text layout={{ paddingVertical: 10, paddingHorizontal: 14, marginBottom: 4 }} fontSize={17} gestureRecognizers={[tap]}>
      {label}
    </Text>
  )
}

export function App() {
  const [log, setLog] = useState('Ready')
  const report = (line: string) => setLog(line)
  const fail = (error: unknown) => report(`Error: ${error instanceof Error ? error.message.split('\n')[0] : String(error)}`)

  return (
    <View layout={{ flex: 1, paddingTop: 80, paddingHorizontal: 24 }}>
      <Text fontSize={28} fontWeight="bold">nitro-ui-haptics</Text>
      <Text layout={{ marginVertical: 12 }}>{log}</Text>
      <Text fontWeight="bold">Impact</Text>
      {(['light', 'medium', 'heavy', 'soft', 'rigid'] as const).map(style => (
        <Button key={style} label={`impact('${style}')`} onPress={() => { Haptics.impact(style); report(`impact ${style}`) }} />
      ))}
      <Text fontWeight="bold">Notification</Text>
      {(['success', 'warning', 'error'] as const).map(type => (
        <Button key={type} label={`notification('${type}')`} onPress={() => { Haptics.notification(type); report(`notification ${type}`) }} />
      ))}
      <Text fontWeight="bold">Selection</Text>
      <Button label="selection()" onPress={() => { Haptics.selection(); report('selection') }} />
    </View>
  )
}
