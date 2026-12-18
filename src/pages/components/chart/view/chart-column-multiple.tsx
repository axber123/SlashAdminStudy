import { Chart, useChart } from "@/components/chart";

const series = [
	{
		name: "净利润",
		data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
	},
	{
		name: "收入",
		data: [76, 85, 101, 98, 87, 105, 91, 114, 94],
	},
];
export default function ChartColumnMultiple() {
	const chartOptions = useChart({
		stroke: {
			show: true,
			width: 2,
			colors: ["transparent"],
		},
		xaxis: {
			categories: ["2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月"],
		},
		tooltip: {
			y: {
				formatter: (value: number) => `$ ${value} thousands`,
			},
		},
		plotOptions: { bar: { columnWidth: "36%" } },
	});

	return <Chart type="bar" series={series} options={chartOptions} height={320} />;
}
