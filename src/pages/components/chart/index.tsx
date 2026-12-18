import { Button } from "@/ui/button";
import { Card, CardHeader, CardTitle } from "@/ui/card";
import ChartArea from "./view/chart-area";
import ChartBar from "./view/chart-bar";
import ChartColumnStacked from "./view/chart-column-Stacked";
import ChartColumnMultiple from "./view/chart-column-multiple";
import ChartColumnNegative from "./view/chart-column-negative";
import ChartColumnSingle from "./view/chart-column-single";
import ChartDonut from "./view/chart-donut";
import ChartLine from "./view/chart-line";
import ChartMixed from "./view/chart-mixed";
import ChartPie from "./view/chart-pie";
import ChartRadar from "./view/chart-radar";
import ChartRadial from "./view/chart-radial";

export default function ChartPage() {
	return (
		<>
			<Button variant="link" asChild>
				<a href="https://apexcharts.com" target="_blank" rel="noreferrer">
					https://apexcharts.com
				</a>
			</Button>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				<Card title="区域图">
					<CardHeader>
						<CardTitle>区域图</CardTitle>
					</CardHeader>
					<ChartArea />
				</Card>
				<Card title="折线图">
					<CardHeader>
						<CardTitle>折线图</CardTitle>
					</CardHeader>
					<ChartLine />
				</Card>
				<Card title="单柱状图">
					<CardHeader>
						<CardTitle>单柱状图</CardTitle>
					</CardHeader>
					<ChartColumnSingle />
				</Card>
				<Card title="多柱状图">
					<CardHeader>
						<CardTitle>多柱状图</CardTitle>
					</CardHeader>
					<ChartColumnMultiple />
				</Card>
				<Card title="堆叠柱状图">
					<CardHeader>
						<CardTitle>堆叠柱状图</CardTitle>
					</CardHeader>
					<ChartColumnStacked />
				</Card>
				<Card title="负值柱状图">
					<CardHeader>
						<CardTitle>负值柱状图</CardTitle>
					</CardHeader>
					<ChartColumnNegative />
				</Card>
				<Card title="条形图">
					<CardHeader>
						<CardTitle>条形图</CardTitle>
					</CardHeader>
					<ChartBar />
				</Card>
				<Card title="混合柱状图">
					<CardHeader>
						<CardTitle>混合柱状图</CardTitle>
					</CardHeader>
					<ChartMixed />
				</Card>
				<Card title="饼图">
					<CardHeader>
						<CardTitle>饼图</CardTitle>
					</CardHeader>
					<ChartPie />
				</Card>
				<Card title="环形图">
					<CardHeader>
						<CardTitle>环形图</CardTitle>
					</CardHeader>
					<ChartDonut />
				</Card>
				<Card title="径向条形图">
					<CardHeader>
						<CardTitle>径向条形图</CardTitle>
					</CardHeader>
					<ChartRadial />
				</Card>
				<Card title="雷达图">
					<CardHeader>
						<CardTitle>雷达图</CardTitle>
					</CardHeader>
					<ChartRadar />
				</Card>
			</div>
		</>
	);
}
