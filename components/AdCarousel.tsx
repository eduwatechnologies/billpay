import { useEffect, useRef } from 'react';
import { Text, View, useWindowDimensions, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { ADS } from '@/lib/data';
import { Icon } from './Icon';
import { PressableScale } from './PressableScale';

const GAP = 12;
const SIDE = 20;

function Dot({ i, x, interval }: { i: number; x: SharedValue<number>; interval: number }) {
  const style = useAnimatedStyle(() => {
    const r = [(i - 1) * interval, i * interval, (i + 1) * interval];
    return {
      width: interpolate(x.value, r, [6, 18, 6], Extrapolation.CLAMP),
      opacity: interpolate(x.value, r, [0.4, 1, 0.4], Extrapolation.CLAMP),
    };
  });
  return <Animated.View className="h-1.5 rounded-full bg-brand" style={style} />;
}

export function AdCarousel() {
  const { width } = useWindowDimensions();
  const cardW = width - SIDE * 2 - 24; // leaves a peek of the next card
  const interval = cardW + GAP;
  const x = useSharedValue(0);
  const ref = useRef<Animated.ScrollView>(null);
  const index = useRef(0);

  const onScroll = useAnimatedScrollHandler((e) => {
    x.value = e.contentOffset.x;
  });

  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    index.current = Math.round(e.nativeEvent.contentOffset.x / interval);
  };

  // Advance every 4 seconds, looping back to the first card.
  useEffect(() => {
    const t = setInterval(() => {
      index.current = (index.current + 1) % ADS.length;
      ref.current?.scrollTo({ x: index.current * interval, animated: true });
    }, 4000);
    return () => clearInterval(t);
  }, [interval]);

  return (
    <View>
      <Animated.ScrollView
        ref={ref}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={interval}
        decelerationRate="fast"
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onEnd}
        contentContainerStyle={{ paddingHorizontal: SIDE, gap: GAP }}
        accessibilityLabel="Promotions"
      >
        {ADS.map((ad) => (
          <View key={ad.id} style={{ width: cardW }} className="min-h-[104px] flex-row items-center justify-between gap-3 overflow-hidden rounded-3xl bg-ink px-5 py-4">
            <View className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-brand/15" />
            <View className="flex-1">
              <View className="self-start rounded-md bg-brand px-1.5 py-px">
                <Text className="text-[10px] font-extrabold text-ink">OFFER</Text>
              </View>
              <Text className="mt-1.5 text-[15px] font-bold text-white">{ad.title}</Text>
              <Text className="mt-0.5 text-xs text-white/60">{ad.body}</Text>
            </View>
            <PressableScale className="h-11 flex-row items-center gap-1.5 rounded-xl bg-brand px-4" accessibilityRole="button" accessibilityLabel="Open offer">
              <Text className="font-bold text-ink">Open</Text>
              <Icon name="arrow-up-right" size={16} color="#111111" />
            </PressableScale>
          </View>
        ))}
      </Animated.ScrollView>
      <View className="mt-2.5 flex-row justify-center gap-1.5">
        {ADS.map((ad, i) => (
          <Dot key={ad.id} i={i} x={x} interval={interval} />
        ))}
      </View>
    </View>
  );
}
