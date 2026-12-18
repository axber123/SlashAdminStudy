import { Chart, useChart } from "@/components/chart";

const series = [{ name: "净利润", data: [44, 55, 57, 56, 61, 58, 63, 60, 66] }];
export default function ChartColumnSingle() {
	const chartOptions = useChart({
		plotOptions: {
			bar: {
				columnWidth: "16%",
			},
		},
		stroke: {
			show: false,
		},
		xaxis: {
			categories: ["2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月"],
		},
		tooltip: {
			y: {
				formatter: (value: number) => `$ ${value} thousands`,
			},
		},
	});

	return <Chart type="bar" series={series} options={chartOptions} height={320} />;
}
