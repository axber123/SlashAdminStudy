import { Chart, useChart } from "@/components/chart";

const series = [400, 430, 448, 470, 540, 580, 690, 1100, 1200, 1380];

export default function ChartBar() {
	const chartOptions = useChart({
		stroke: { show: false },
		plotOptions: {
			bar: { horizontal: true, barHeight: "30%" },
		},
		xaxis: {
			categories: [
				"意大利",
				"日本",
				"中国",
				"加拿大",
				"法国",
				"德国",
				"South Korea",
				"荷兰",
				"United States",
				"United Kingdom",
			],
		},
	});

	return <Chart type="bar" series={[{ data: series }]} options={chartOptions} height={320} />;
}
