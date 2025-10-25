import SalesChart from "@/components/SalesChart";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Dimensions,
    FlatList,
    Platform,
    Pressable,
    RefreshControl,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from "react-native";
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from "react-native-svg";

const { width } = Dimensions.get("window");
const isSmallDevice = width < 375;

// Mock Data
const stats = [
    { id: "1", label: "Total Sales", value: "$24,580", change: "+12.5%", icon: "💰", color: "#7b2ff7" },
    { id: "2", label: "Orders", value: "1,420", change: "+8.2%", icon: "📦", color: "#ff5f6d" },
    { id: "3", label: "Customers", value: "3,240", change: "+18.4%", icon: "👥", color: "#24c6dc" },
    { id: "4", label: "Revenue", value: "$45.2K", change: "+22.1%", icon: "📈", color: "#ffc371" },
];

const recentOrders = [
    { id: "1", customer: "John Doe", amount: "$245.00", status: "Completed", time: "2m ago" },
    { id: "2", customer: "Sarah Smith", amount: "$128.50", status: "Pending", time: "15m ago" },
    { id: "3", customer: "Mike Johnson", amount: "$380.00", status: "Completed", time: "1h ago" },
    { id: "4", customer: "Emma Wilson", amount: "$92.30", status: "Processing", time: "2h ago" },
    { id: "5", customer: "Tom Brown", amount: "$567.80", status: "Completed", time: "3h ago" },
];

const quickActions = [
    { id: "1", title: "New Order", icon: "➕", color: "#7b2ff7" },
    { id: "2", title: "Analytics", icon: "📊", color: "#ff5f6d" },
    { id: "3", title: "Products", icon: "🛍️", color: "#24c6dc" },
    { id: "4", title: "Messages", icon: "💬", color: "#ffc371" },
];

const topProducts = [
    { id: "1", name: "Wireless Headphones", sales: 245, revenue: "$4,900", trend: "up" },
    { id: "2", name: "Smart Watch Pro", sales: 189, revenue: "$7,560", trend: "up" },
    { id: "3", name: "USB-C Cable", sales: 432, revenue: "$2,160", trend: "down" },
    { id: "4", name: "Phone Case", sales: 321, revenue: "$3,210", trend: "up" },
];

// Sales comparison data (Last 7 days)
const salesData = [
    { day: "Mon", thisWeek: 2400, lastWeek: 1800 },
    { day: "Tue", thisWeek: 3200, lastWeek: 2200 },
    { day: "Wed", thisWeek: 2800, lastWeek: 2600 },
    { day: "Thu", thisWeek: 3900, lastWeek: 2900 },
    { day: "Fri", thisWeek: 4200, lastWeek: 3400 },
    { day: "Sat", thisWeek: 5100, lastWeek: 4200 },
    { day: "Sun", thisWeek: 4800, lastWeek: 3800 },
];

// Revenue by category
const categoryData = [
    { category: "Electronics", value: 45, color: "#7b2ff7" },
    { category: "Fashion", value: 28, color: "#ff5f6d" },
    { category: "Home", value: 18, color: "#24c6dc" },
    { category: "Books", value: 9, color: "#ffc371" },
];

export default function Dashboard() {
    const router = useRouter();
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1500);
    };

    // Create smooth curve path (Bezier curve)
    const createSmoothPath = (data: any[], maxValue: number, height: number) => {
        if (data.length === 0) return "";

        const points = data.map((item, index) => ({
            x: (index / (data.length - 1)) * 100,
            y: height - (item / maxValue) * height
        }));

        let path = `M ${points[0].x} ${points[0].y}`;

        for (let i = 0; i < points.length - 1; i++) {
            const current = points[i];
            const next = points[i + 1];
            const controlX = (current.x + next.x) / 2;

            path += ` Q ${controlX} ${current.y}, ${controlX} ${(current.y + next.y) / 2}`;
            path += ` Q ${controlX} ${next.y}, ${next.x} ${next.y}`;
        }

        return path;
    };

    // Create area fill path
    const createAreaPath = (data: any[], maxValue: number, height: number) => {
        const linePath = createSmoothPath(data, maxValue, height);
        return `${linePath} L 100 ${height} L 0 ${height} Z`;
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Completed": return "#4ade80";
            case "Pending": return "#fbbf24";
            case "Processing": return "#60a5fa";
            default: return "#9ca3af";
        }
    };

    const renderStatCard = ({ item }: any) => (
        <View style={[styles.statCard, { borderLeftColor: item.color }]}>
            <Text style={styles.statIcon}>{item.icon}</Text>
            <View style={styles.statContent}>
                <Text style={styles.statLabel}>{item.label}</Text>
                <Text style={styles.statValue}>{item.value}</Text>
                <Text style={[styles.statChange, { color: item.change.startsWith("+") ? "#4ade80" : "#ef4444" }]}>
                    {item.change}
                </Text>
            </View>
        </View>
    );

    const renderQuickAction = ({ item }: any) => (
        <Pressable style={[styles.actionCard, { backgroundColor: item.color + "15" }]}>
            <Text style={styles.actionIcon}>{item.icon}</Text>
            <Text style={styles.actionTitle}>{item.title}</Text>
        </Pressable>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Welcome back! 👋</Text>
                    <Text style={styles.username}>demo@demo.com</Text>
                </View>
                <Pressable style={styles.avatarBtn}>
                    <Text style={styles.avatar}>👤</Text>
                </Pressable>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor="#7b2ff7"
                        colors={["#7b2ff7"]}
                    />
                }
            >
                {/* Stats Grid */}
                <Text style={styles.sectionTitle}>Overview</Text>
                <FlatList
                    data={stats}
                    renderItem={renderStatCard}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    scrollEnabled={false}
                    columnWrapperStyle={styles.statsRow}
                    contentContainerStyle={styles.statsContainer}
                />

                {/* Quick Actions */}
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <FlatList
                    data={quickActions}
                    renderItem={renderQuickAction}
                    keyExtractor={item => item.id}
                    numColumns={4}
                    scrollEnabled={false}
                    columnWrapperStyle={styles.actionsRow}
                    contentContainerStyle={styles.actionsContainer}
                />

                {/* Sales Comparison Chart */}
                <Text style={styles.sectionTitle}>Sales Comparison</Text>
                <View style={styles.chartCard}>

                    <View style={styles.chartLegend}>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: "#7b2ff7" }]} />
                            <Text style={styles.legendText}>This Week</Text>
                        </View>
                        <View style={styles.legendItem}>
                            <View style={[styles.legendDot, { backgroundColor: "#ff5f6d" }]} />
                            <Text style={styles.legendText}>Last Week</Text>
                        </View>
                    </View>

                    {/* ✅ Replaced custom SVG chart with imported reusable chart */}
                    <View style={styles.svgChartContainer}>
                        <SalesChart />
                    </View>

                </View>

                {/* Revenue Trend - Multi Line Chart */}
                <Text style={styles.sectionTitle}>Revenue Trend</Text>
                <View style={styles.chartCard}>
                    <View style={styles.svgChartContainer}>
                        <Svg height="120" width="100%" viewBox="0 0 100 120">
                            <Defs>
                                {categoryData.map((cat, idx) => (
                                    <LinearGradient key={idx} id={`grad${idx}`} x1="0" y1="0" x2="0" y2="1">
                                        <Stop offset="0" stopColor={cat.color} stopOpacity="0.2" />
                                        <Stop offset="1" stopColor={cat.color} stopOpacity="0.02" />
                                    </LinearGradient>
                                ))}
                            </Defs>

                            {/* Grid lines */}
                            {[20, 40, 60, 80].map((y) => (
                                <Path
                                    key={y}
                                    d={`M 0 ${y} L 100 ${y}`}
                                    stroke="rgba(255,255,255,0.06)"
                                    strokeWidth="0.3"
                                />
                            ))}

                            {/* Category Lines */}
                            {categoryData.map((cat, catIndex) => {
                                const trendData = [28, 35, 32, 42, 48, 45, cat.value];

                                return (
                                    <React.Fragment key={catIndex}>
                                        {/* Area Fill */}
                                        <Path
                                            d={createAreaPath(trendData, 100, 90)}
                                            fill={`url(#grad${catIndex})`}
                                            opacity="0.5"
                                        />

                                        {/* Line */}
                                        <Path
                                            d={createSmoothPath(trendData, 100, 90)}
                                            stroke={cat.color}
                                            strokeWidth="2"
                                            fill="none"
                                        />

                                        {/* End Point */}
                                        <Circle
                                            cx={100}
                                            cy={90 - (cat.value / 100) * 90}
                                            r="2"
                                            fill={cat.color}
                                            stroke="#fff"
                                            strokeWidth="1"
                                        />
                                    </React.Fragment>
                                );
                            })}
                        </Svg>

                        {/* Legend at bottom */}
                        <View style={styles.categoryLegendBottom}>
                            {categoryData.map((item, index) => (
                                <View key={index} style={styles.legendItem}>
                                    <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                                    <Text style={styles.legendTextSmall}>{item.category}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Recent Orders */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Orders</Text>
                    <Pressable>
                        <Text style={styles.viewAll}>View All →</Text>
                    </Pressable>
                </View>
                <View style={styles.ordersCard}>
                    {recentOrders.map((order, index) => (
                        <Pressable key={order.id} style={[
                            styles.orderItem,
                            index !== recentOrders.length - 1 && styles.orderBorder
                        ]}>
                            <View style={styles.orderLeft}>
                                <Text style={styles.orderCustomer}>{order.customer}</Text>
                                <Text style={styles.orderTime}>{order.time}</Text>
                            </View>
                            <View style={styles.orderRight}>
                                <Text style={styles.orderAmount}>{order.amount}</Text>
                                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + "20" }]}>
                                    <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                                        {order.status}
                                    </Text>
                                </View>
                            </View>
                        </Pressable>
                    ))}
                </View>

                {/* Top Products */}
                <Text style={styles.sectionTitle}>Top Products</Text>
                <View style={styles.productsCard}>
                    {topProducts.map((product, index) => (
                        <View key={product.id} style={[
                            styles.productItem,
                            index !== topProducts.length - 1 && styles.productBorder
                        ]}>
                            <View style={styles.productLeft}>
                                <Text style={styles.productName}>{product.name}</Text>
                                <Text style={styles.productSales}>{product.sales} sales</Text>
                            </View>
                            <View style={styles.productRight}>
                                <Text style={styles.productRevenue}>{product.revenue}</Text>
                                <Text style={styles.productTrend}>
                                    {product.trend === "up" ? "↗️" : "↘️"}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>

                <View style={{ height: 20 }} />
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
                <Pressable style={styles.navItem}>
                    <Text style={styles.navIconActive}>🏠</Text>
                    <Text style={styles.navLabelActive}>Home</Text>
                </Pressable>
                <Pressable style={styles.navItem}>
                    <Text style={styles.navIcon}>📊</Text>
                    <Text style={styles.navLabel}>Stats</Text>
                </Pressable>
                <Pressable style={styles.navItem}>
                    <Text style={styles.navIcon}>🔔</Text>
                    <Text style={styles.navLabel}>Alerts</Text>
                </Pressable>
                <Pressable style={styles.navItem}>
                    <Text style={styles.navIcon}>⚙️</Text>
                    <Text style={styles.navLabel}>Settings</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0f0c29",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingTop: Platform.OS === "ios" ? 50 : 40,
        paddingBottom: 16,
        backgroundColor: "rgba(255,255,255,0.02)",
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255,255,255,0.05)",
    },
    greeting: {
        fontSize: isSmallDevice ? 18 : 20,
        fontWeight: "700",
        color: "#fff",
    },
    username: {
        fontSize: isSmallDevice ? 11 : 12,
        color: "#9ca3af",
        marginTop: 2,
    },
    avatarBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "rgba(123,47,247,0.2)",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "rgba(123,47,247,0.3)",
    },
    avatar: {
        fontSize: 20,
    },
    sectionTitle: {
        fontSize: isSmallDevice ? 15 : 16,
        fontWeight: "700",
        color: "#fff",
        marginTop: 20,
        marginBottom: 12,
        marginHorizontal: 16,
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: 16,
        marginTop: 20,
        marginBottom: 12,
    },
    viewAll: {
        fontSize: isSmallDevice ? 11 : 12,
        color: "#7b2ff7",
        fontWeight: "600",
    },
    statsContainer: {
        paddingHorizontal: 16,
    },
    statsRow: {
        justifyContent: "space-between",
        marginBottom: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: "rgba(255,255,255,0.04)",
        borderRadius: 12,
        padding: 12,
        marginHorizontal: 4,
        borderLeftWidth: 3,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
    },
    statIcon: {
        fontSize: isSmallDevice ? 20 : 24,
        marginBottom: 8,
    },
    statContent: {
        gap: 2,
    },
    statLabel: {
        fontSize: isSmallDevice ? 10 : 11,
        color: "#9ca3af",
        fontWeight: "600",
    },
    statValue: {
        fontSize: isSmallDevice ? 16 : 18,
        fontWeight: "800",
        color: "#fff",
        marginVertical: 2,
    },
    statChange: {
        fontSize: isSmallDevice ? 10 : 11,
        fontWeight: "700",
    },
    actionsContainer: {
        paddingHorizontal: 16,
    },
    actionsRow: {
        justifyContent: "space-between",
        marginBottom: 12,
    },
    actionCard: {
        flex: 1,
        aspectRatio: 1,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: 4,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
    },
    actionIcon: {
        fontSize: isSmallDevice ? 20 : 24,
        marginBottom: 4,
    },
    actionTitle: {
        fontSize: isSmallDevice ? 9 : 10,
        color: "#e5e7eb",
        fontWeight: "600",
        textAlign: "center",
    },
    ordersCard: {
        marginHorizontal: 16,
        backgroundColor: "rgba(255,255,255,0.04)",
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
    },
    orderItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 10,
    },
    orderBorder: {
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255,255,255,0.06)",
    },
    orderLeft: {
        flex: 1,
    },
    orderCustomer: {
        fontSize: isSmallDevice ? 12 : 13,
        fontWeight: "600",
        color: "#fff",
        marginBottom: 2,
    },
    orderTime: {
        fontSize: isSmallDevice ? 10 : 11,
        color: "#9ca3af",
    },
    orderRight: {
        alignItems: "flex-end",
    },
    orderAmount: {
        fontSize: isSmallDevice ? 12 : 13,
        fontWeight: "700",
        color: "#fff",
        marginBottom: 4,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
    },
    statusText: {
        fontSize: isSmallDevice ? 9 : 10,
        fontWeight: "600",
    },
    productsCard: {
        marginHorizontal: 16,
        backgroundColor: "rgba(255,255,255,0.04)",
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
    },
    productItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 10,
    },
    productBorder: {
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255,255,255,0.06)",
    },
    productLeft: {
        flex: 1,
    },
    productName: {
        fontSize: isSmallDevice ? 12 : 13,
        fontWeight: "600",
        color: "#fff",
        marginBottom: 2,
    },
    productSales: {
        fontSize: isSmallDevice ? 10 : 11,
        color: "#9ca3af",
    },
    productRight: {
        alignItems: "flex-end",
        flexDirection: "row",
        gap: 6,
    },
    productRevenue: {
        fontSize: isSmallDevice ? 12 : 13,
        fontWeight: "700",
        color: "#4ade80",
    },
    productTrend: {
        fontSize: isSmallDevice ? 14 : 16,
    },
    bottomNav: {
        flexDirection: "row",
        backgroundColor: "rgba(255,255,255,0.03)",
        borderTopWidth: 1,
        borderTopColor: "rgba(255,255,255,0.06)",
        paddingBottom: Platform.OS === "ios" ? 20 : 10,
        paddingTop: 10,
    },
    navItem: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    navIcon: {
        fontSize: isSmallDevice ? 18 : 20,
        opacity: 0.5,
        marginBottom: 3,
    },
    navIconActive: {
        fontSize: isSmallDevice ? 18 : 20,
        marginBottom: 3,
    },
    navLabel: {
        fontSize: isSmallDevice ? 9 : 10,
        color: "#9ca3af",
        fontWeight: "500",
    },
    navLabelActive: {
        fontSize: isSmallDevice ? 9 : 10,
        color: "#7b2ff7",
        fontWeight: "700",
    },
    chartCard: {
        marginHorizontal: 16,
        backgroundColor: "rgba(255,255,255,0.04)",
        borderRadius: 12,
        padding: 14,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.06)",
        marginBottom: 12,
    },
    chartLegend: {
        flexDirection: "row",
        justifyContent: "center",
        marginBottom: 16,
        gap: 20,
    },
    legendItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    legendText: {
        fontSize: isSmallDevice ? 10 : 11,
        color: "#e5e7eb",
        fontWeight: "600",
    },
    legendTextSmall: {
        fontSize: isSmallDevice ? 9 : 10,
        color: "#e5e7eb",
        fontWeight: "500",
    },
    svgChartContainer: {
        marginVertical: 10,
    },
    xAxisLabels: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 4,
        marginTop: 8,
    },
    xLabel: {
        fontSize: isSmallDevice ? 9 : 10,
        color: "#9ca3af",
        fontWeight: "600",
    },
    categoryLegendBottom: {
        flexDirection: "row",
        justifyContent: "space-around",
        flexWrap: "wrap",
        gap: 8,
        marginTop: 12,
    },
});