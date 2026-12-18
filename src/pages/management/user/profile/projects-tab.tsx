import { fakeAvatars } from "@/_mock/utils";
import { AvatarGroup } from "@/components/avatar-group";
import { Icon } from "@/components/icon";
import { Avatar, AvatarImage } from "@/ui/avatar";
import { Badge } from "@/ui/badge";
import { Button } from "@/ui/button";
import { Card, CardContent } from "@/ui/card";
import { Text } from "@/ui/typography";
import { faker } from "@faker-js/faker";
import dayjs from "dayjs";

export default function ProjectsTab() {
	const items = [
		{
			icon: <Icon icon="logos:react" size={40} />,
			name: "后台管理模板",
			client: faker.person.fullName(),
			desc: "时间是我们最宝贵的资产，因此我们希望通过创建……来帮你节省时间。",
			members: fakeAvatars(5),
			startDate: dayjs(faker.date.past({ years: 1 })),
			deadline: dayjs(faker.date.future({ years: 1 })),
			messages: 236,
			allHours: "98/135",
			allTasks: faker.number.int({ min: 60, max: 99 }),
			closedTasks: faker.number.int({ min: 30, max: 60 }),
		},
		{
			icon: <Icon icon="logos:vue" size={40} />,
			name: "应用设计",
			desc: "应用设计融合了用户界面（UI）与用户体验（UX）。",
			client: faker.person.fullName(),
			members: fakeAvatars(7),
			startDate: dayjs(faker.date.past({ years: 1 })),
			deadline: dayjs(faker.date.future({ years: 1 })),
			messages: 236,
			allHours: "880/421",
			allTasks: faker.number.int({ min: 60, max: 99 }),
			closedTasks: faker.number.int({ min: 30, max: 60 }),
		},
		{
			icon: <Icon icon="logos:figma" size={40} />,
			name: "Figma 仪表盘",
			desc: "使用此模板来组织你的设计项目，核心特性包括……",
			client: faker.person.fullName(),
			members: fakeAvatars(3),
			startDate: dayjs(faker.date.past({ years: 1 })),
			deadline: dayjs(faker.date.future({ years: 1 })),
			messages: 236,
			allHours: "1.2k/820",
			allTasks: faker.number.int({ min: 60, max: 99 }),
			closedTasks: faker.number.int({ min: 30, max: 60 }),
		},
		{
			icon: <Icon icon="logos:html-5" size={40} />,
			name: "企业官网建设",
			desc: "你的域名应当体现你的产品或服务，这样你的……",
			client: faker.person.fullName(),
			members: fakeAvatars(11),
			startDate: dayjs(faker.date.past({ years: 1 })),
			deadline: dayjs(faker.date.future({ years: 1 })),
			messages: 236,
			allHours: "142/420",
			allTasks: faker.number.int({ min: 60, max: 99 }),
			closedTasks: faker.number.int({ min: 30, max: 60 }),
		},
		{
			icon: <Icon icon="logos:adobe-xd" size={40} />,
			name: "Logo 设计",
			desc: "由顶尖 Logo 设计师打造的高品质 Logo 方案，为业务建立品牌形象。",
			client: faker.person.fullName(),
			members: fakeAvatars(5),
			startDate: dayjs(faker.date.past({ years: 1 })),
			deadline: dayjs(faker.date.future({ years: 1 })),
			messages: 232,
			allHours: "580/445",
			allTasks: faker.number.int({ min: 60, max: 99 }),
			closedTasks: faker.number.int({ min: 30, max: 60 }),
		},
	];
	return (
		<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
			{items.map((item) => (
				<Card key={item.name} className="flex w-full flex-col">
					<CardContent>
						<header className="flex w-full items-center">
							{item.icon}

							<div className="flex flex-col">
								<Text variant="body1" className="ml-4">
									{item.name}
								</Text>
								<Text variant="caption" className="ml-4">
									客户：{item.client}
								</Text>
							</div>

							<div className="ml-auto flex opacity-70">
								<Button variant="ghost" size="icon">
									<Icon icon="fontisto:more-v-a" size={18} />
								</Button>
							</div>
						</header>

						<main className="mt-4 w-full">
							<div className="my-2 flex justify-between">
								<Text variant="body1">
									开始日期：
									<Text variant="caption" className="ml-2">
										{item.startDate.format("DD/MM/YYYY")}
									</Text>
								</Text>

								<Text variant="body1">
									截止日期：
									<Text variant="caption" className="ml-2">
										{item.deadline.format("DD/MM/YYYY")}
									</Text>
								</Text>
							</div>
							<span className="opacity-70">{item.desc}</span>
						</main>

						<footer className="flex w-full  flex-col items-center">
							<div className="mb-4 flex w-full justify-between">
								<span>
									<Text variant="body1">总工时：</Text>
									<Text variant="caption" className="ml-2">
										{item.allHours}
									</Text>
								</span>

								<Badge variant="warning">{item.deadline.diff(dayjs(), "day")} 天后截止</Badge>
							</div>
							<div className="flex w-full ">
								<AvatarGroup max={{ count: 3 }} size="small">
									{item.members.map((memberAvatar) => (
										<Avatar key={memberAvatar}>
											<AvatarImage src={memberAvatar} />
										</Avatar>
									))}
								</AvatarGroup>

								<div className="ml-auto flex items-center opacity-50">
									<Icon icon="solar:chat-round-line-linear" size={24} />
									<Text variant="subTitle2" className="ml-2">
										{item.messages}
									</Text>
								</div>
							</div>
						</footer>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
