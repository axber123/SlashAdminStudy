import { Chart, useChart } from "@/components/chart";

const series = [
	{
		name: "桌面端",
		data: [10, 41, 35, 51, 49, 62, 69, 91, 148],
	},
];
export default function ChartLine() {
	const chartOptions = useChart({
		xaxis: {
			categories: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月"],
		},
		tooltip: {
			x: {
				show: false,
			},
			marker: { show: false },
		},
	});

	return <Chart type="line" series={series} options={chartOptions} height={320} />;
}
