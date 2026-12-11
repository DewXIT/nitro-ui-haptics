// nitro-ui-haptics example: haptics in the places real apps use them.
import { useMemo, useRef, useState } from 'react'
import { AnimationCurve, TapGestureRecognizer, Text, View, type ViewRef } from 'nitro-ui-renderer'
import { Haptics } from 'nitro-ui-haptics'

const BACKGROUND = 0xf2f2f7ff
const CARD = 0xffffffff
const LABEL = 0x111111ff
const SECONDARY = 0x6b7280ff
const BLUE = 0x007affff
const GREEN = 0x34c759ff
const RED = 0xff3b30ff

function usePress(onPress: (view: ViewRef) => void) {
  return useMemo(() => {
    const recognizer = new TapGestureRecognizer()
    recognizer.onTap = (_, view) => onPress(view as ViewRef)
    return recognizer
  }, [onPress])
}

function bounce(view: ViewRef, scale = 0.92) {
  view.setScale(scale, scale, 1)
  view.animateSpring(0.45, 0.5, () => view.setScale(1, 1, 1)).startAnimation()
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View layout={{ marginTop: 22 }}>
      <Text color={SECONDARY} fontSize={13} layout={{ marginLeft: 16, marginBottom: 7 }}>{title.toUpperCase()}</Text>
      <View layout={{ padding: 16 }} style={{ background: CARD, cornerRadius: 14 }}>{children}</View>
    </View>
  )
}

export function App() {
  const toast = useRef<ViewRef>(null)
  const card = useRef<ViewRef>(null)
  const [call, setCall] = useState('')
  const [liked, setLiked] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [ordered, setOrdered] = useState(false)

  const toastVisible = useRef(false)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const show = (text: string) => {
    setCall(text)
    const t = toast.current
    if (!t) return
    if (hideTimer.current !== undefined) clearTimeout(hideTimer.current)
    if (toastVisible.current) {
      // Already on screen: swap the text with a small pulse instead of sliding in again.
      t.setScale(1.05, 1.05, 1)
      t.animateSpring(0.3, 0.7, () => t.setScale(1, 1, 1)).startAnimation()
    } else {
      toastVisible.current = true
      t.setTranslation(0, 16, 0)
      t.animateSpring(0.4, 0.85, () => {
        t.setTranslation(0, 0, 0)
        t.opacity = 1
      }).startAnimation()
    }
    hideTimer.current = setTimeout(() => {
      toastVisible.current = false
      t.animate(0.25, AnimationCurve.EaseIn, () => {
        t.opacity = 0
        t.setTranslation(0, 8, 0)
      }).startAnimation()
    }, 1600)
  }

  const like = usePress(view => {
    bounce(view, 1.25)
    setLiked(value => !value)
    Haptics.impact('light')
    show("Haptics.impact('light')")
  })
  const minus = usePress(view => {
    bounce(view)
    setQuantity(value => Math.max(1, value - 1))
    Haptics.selection()
    show('Haptics.selection()')
  })
  const plus = usePress(view => {
    bounce(view)
    setQuantity(value => Math.min(9, value + 1))
    Haptics.selection()
    show('Haptics.selection()')
  })
  const order = usePress(view => {
    bounce(view, 0.96)
    setOrdered(true)
    Haptics.notification('success')
    show("Haptics.notification('success')")
    setTimeout(() => setOrdered(false), 1800)
  })
  const remove = usePress(() => {
    Haptics.notification('error')
    show("Haptics.notification('error')")
    const c = card.current
    if (!c) return
    ;[-12, 10, -7, 4, 0].forEach((x, index) => {
      setTimeout(() => c.animate(0.05, AnimationCurve.EaseInOut, () => c.setTranslation(x, 0, 0)).startAnimation(), index * 55)
    })
  })
  const heavy = usePress(view => {
    bounce(view, 0.94)
    Haptics.impact('heavy')
    show("Haptics.impact('heavy')")
  })

  return (
    <View layout={{ flex: 1, paddingTop: 64, paddingHorizontal: 16 }} style={{ background: BACKGROUND }}>
      <Text color={LABEL} fontSize={34} fontWeight="bold" layout={{ marginLeft: 4 }}>Haptics</Text>

      <Card title="Like · impact light">
        <View layout={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text color={LABEL} fontSize={17} fontWeight="semibold">Morning ride</Text>
            <Text color={SECONDARY} fontSize={15}>42 km · 1 h 38 min</Text>
          </View>
          <Text color={liked ? RED : SECONDARY} fontSize={30} gestureRecognizers={[like]} layout={{ padding: 4 }}>{liked ? '♥' : '♡'}</Text>
        </View>
      </Card>

      <Card title="Stepper · selection">
        <View layout={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text color={LABEL} fontSize={17}>Espresso beans</Text>
          <View layout={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View gestureRecognizers={[minus]} layout={{ width: 34, height: 34, alignItems: 'center', justifyContent: 'center' }} style={{ background: BACKGROUND, cornerRadius: 17 }}>
              <Text color={BLUE} fontSize={22} fontWeight="semibold">−</Text>
            </View>
            <Text color={LABEL} fontSize={20} fontWeight="semibold">{String(quantity)}</Text>
            <View gestureRecognizers={[plus]} layout={{ width: 34, height: 34, alignItems: 'center', justifyContent: 'center' }} style={{ background: BACKGROUND, cornerRadius: 17 }}>
              <Text color={BLUE} fontSize={22} fontWeight="semibold">+</Text>
            </View>
          </View>
        </View>
      </Card>

      <Card title="Checkout · notification">
        <View ref={card}>
          <View gestureRecognizers={[order]} layout={{ height: 50, alignItems: 'center', justifyContent: 'center' }} style={{ background: ordered ? GREEN : BLUE, cornerRadius: 12 }}>
            <Text color={CARD} fontSize={17} fontWeight="semibold">{ordered ? 'Order placed ✓' : `Place order · ${quantity * 18} zł`}</Text>
          </View>
          <View gestureRecognizers={[remove]} layout={{ height: 44, marginTop: 10, alignItems: 'center', justifyContent: 'center' }}>
            <Text color={RED} fontSize={17}>Remove payment card</Text>
          </View>
        </View>
      </Card>

      <Card title="Drag & drop · impact heavy">
        <View gestureRecognizers={[heavy]} layout={{ height: 64, alignItems: 'center', justifyContent: 'center' }} style={{ background: BACKGROUND, cornerRadius: 12 }}>
          <Text color={LABEL} fontSize={16} fontWeight="medium">Drop the file here</Text>
        </View>
      </Card>

      <View ref={toast} layout={{ position: 'absolute', bottom: 44, left: 16, right: 16, alignItems: 'center' }} style={{ opacity: 0 }}>
        <View layout={{ paddingVertical: 10, paddingHorizontal: 16 }} style={{ background: 0x1c1c1eff, cornerRadius: 20 }}>
          <Text layout={{ paddingRight: 1 }} color={CARD} fontSize={15} fontWeight="medium" numberOfLines={1} iosRenderer="core-text">{call}</Text>
        </View>
      </View>
    </View>
  )
}
