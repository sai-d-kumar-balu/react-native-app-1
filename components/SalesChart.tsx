import { Circle } from "@shopify/react-native-skia";
import React from "react";
import { View } from "react-native";
import {
    runOnJS,
    useAnimatedReaction,
    useDerivedValue,
} from "react-native-reanimated";
import {
    CartesianChart,
    Line,
    useChartPressState,
} from "victory-native";

const DATA = [
    { day: "Mon", highTmp: 2400 },
    { day: "Tue", highTmp: 3200 },
    { day: "Wed", highTmp: 2800 },
    { day: "Thu", highTmp: 3900 },
    { day: "Fri", highTmp: 4200 },
    { day: "Sat", highTmp: 5100 },
    { day: "Sun", highTmp: 4800 },
];

export default function SalesChart() {
    const INIT_STATE: { x: string; y: { highTmp: number } } = {
        x: "",
        y: { highTmp: 0 },
    };


    // Chart gesture state
    const { state, isActive } = useChartPressState(INIT_STATE);

    // Local state to pass safe numbers to React component
    const [tooltip, setTooltip] = React.useState<{
        x: number;
        y: number;
        value: string;
    } | null>(null);

    // Derived value to track shared values
    const tooltipData = useDerivedValue(() => {
        if (!isActive) return null;

        return {
            x: state.x.position.value,
            y: state.y.highTmp.position.value,
            value: `${Math.round(state.y.highTmp.value.value)} 💰`,
        };
    });

    // Update local state safely on JS thread
    useAnimatedReaction(
        () => tooltipData.value,
        (val) => {
            runOnJS(setTooltip)(val);
        }
    );

    return (
        <View style={{ height: 220 }}>
            <CartesianChart
                data={DATA}
                xKey="day"
                yKeys={["highTmp"]}
                axisOptions={{
                    labelColor: "#ccc",
                    labelPosition: "outset",
                }}
                padding={{ left: 40, right: 20, top: 20, bottom: 40 }}
                chartPressState={state}
            >
                {({ points }) => (
                    <>
                        <Line
                            points={points.highTmp}
                            strokeWidth={3}
                            color="#7b2ff7"
                            animate={{ type: "spring" }}
                        />

                        {/* Tooltip */}
                        {tooltip && (
                            <Tooltip x={tooltip.x} y={tooltip.y} value={tooltip.value} />
                        )}
                    </>
                )}
            </CartesianChart>
        </View>
    );
}

function Tooltip({
    x,
    y,
    value,
}: {
    x: number;
    y: number;
    value: string;
}) {
    return (
        <>
            {/* Outer halo */}
            <Circle cx={x} cy={y} r={10} color="#7b2ff7" opacity={0.4} />
            {/* Inner pointer */}
            <Circle cx={x} cy={y} r={6} color="white" />
        </>
    );
}
