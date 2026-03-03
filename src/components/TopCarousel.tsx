import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Text,
  View,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Ticket } from "../types";

const { width } = Dimensions.get("window");

type Props = {
  tickets: Ticket[];
  getMinutes: (t: Ticket) => number;
};

export default function TopCarousel({ tickets, getMinutes }: Props) {
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const itemWidth = useMemo(() => Math.min(width - 32, 420), []);
  const sideGap = useMemo(() => (width - itemWidth) / 2, [itemWidth]);

  useEffect(() => {
    if (paused || tickets.length <= 1) return;

    const id = setInterval(() => {
      const next = (index + 1) % tickets.length;
      listRef.current?.scrollToIndex({ index: next, animated: true });
      setIndex(next);
    }, 3000);

    return () => clearInterval(id);
  }, [index, paused, tickets.length]);

  function onScroll(e: NativeSyntheticEvent<NativeScrollEvent>) {
    const x = e.nativeEvent.contentOffset.x;
    const newIndex = Math.round(x / itemWidth);
    setIndex(Math.max(0, Math.min(newIndex, tickets.length - 1)));
  }

  return (
    <View>
      <FlatList
        ref={listRef}
        data={tickets}
        horizontal
        pagingEnabled={false}
        snapToInterval={itemWidth}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        keyExtractor={(i) => String(i.id)}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingHorizontal: sideGap }}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        renderItem={({ item }) => {
          const mins = getMinutes(item);
          return (
            <View style={{ width: itemWidth, paddingHorizontal: 8 }}>
              <View
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  padding: 16,
                  gap: 10,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <Text style={{ fontSize: 16, fontWeight: "900" }} numberOfLines={1}>
                    #{item.id} • {item.title}
                  </Text>
                  <Ionicons name="flash-outline" size={18} color="#F59E0B" />
                </View>

                <Text style={{ color: "#374151" }} numberOfLines={2}>
                  {item.details}
                </Text>

                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                    <View
                      style={{
                        paddingHorizontal: 10,
                        paddingVertical: 4,
                        borderRadius: 999,
                        backgroundColor: "#10B98122",
                      }}
                    >
                      <Text style={{ color: "#10B981", fontWeight: "800" }}>{mins} min</Text>
                    </View>

                    <Text style={{ color: "#6B7280" }}>
                      aberto: {new Date(item.openedAt).toLocaleDateString()}
                    </Text>
                  </View>

                  <Pressable
                    onPress={() => setPaused((p) => !p)}
                    style={{ padding: 6, borderRadius: 10, borderWidth: 1, borderColor: "#E5E7EB" }}
                  >
                    <Ionicons name={paused ? "play-outline" : "pause-outline"} size={18} color="#111827" />
                  </Pressable>
                </View>
              </View>
            </View>
          );
        }}
      />

      <View style={{ flexDirection: "row", justifyContent: "center", gap: 6, marginTop: 10 }}>
        {tickets.map((_, i) => (
          <View
            key={i}
            style={{
              width: i === index ? 18 : 8,
              height: 8,
              borderRadius: 99,
              backgroundColor: i === index ? "#2563EB" : "#D1D5DB",
            }}
          />
        ))}
      </View>
    </View>
  );
}