import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle, G } from "react-native-svg";

type Slice = {
  value: number;
  color: string;
};

type Props = {
  data: Slice[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
};

export default function PieChart({
  data,
  size = 200,
  strokeWidth = 26,
  centerLabel = "Total",
}: Props) {
  const total = data.reduce((acc, item) => acc + item.value, 0);

  const r = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;

  let cumulative = 0;


  const empty = total === 0;

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size}>
        <G rotation={-90} origin={`${cx}, ${cy}`}>
          {empty ? (
            <Circle
              cx={cx}
              cy={cy}
              r={r}
              stroke="#E5E7EB"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
          ) : (
            data.map((slice, index) => {
              const percent = slice.value / total;
              const dash = circumference * percent;
              const gap = circumference - dash;

              const dasharray = `${dash} ${gap}`;
              const dashoffset = -circumference * cumulative;

              cumulative += percent;

              return (
                <Circle
                  key={index}
                  cx={cx}
                  cy={cy}
                  r={r}
                  stroke={slice.color}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={dasharray}
                  strokeDashoffset={dashoffset}
                  fill="transparent"
                />
              );
            })
          )}
        </G>
      </Svg>

  
      <View style={{ position: "absolute", alignItems: "center" }}>
        <Text style={{ fontSize: 12, color: "#6B7280", fontWeight: "700" }}>{centerLabel}</Text>
        <Text style={{ fontSize: 22, fontWeight: "900" }}>{total}</Text>
      </View>
    </View>
  );
}