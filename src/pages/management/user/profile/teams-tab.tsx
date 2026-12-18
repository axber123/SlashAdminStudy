import { fakeAvatars } from "@/_mock/utils";
import { Icon } from "@/components/icon";
import { Avatar, AvatarImage } from "@/ui/avatar";
import { Badge } from "@/ui/badge";
import { Button } from "@/ui/button";
import { Card, CardContent } from "@/ui/card";

export default function TeamsTab() {
	const items = [
		{
			icon: <Icon icon="logos:react" size={40} />,
			name: "React开发者",
			desc: "我们不会对你技术栈的其他部分做假设，所以你可以用 React 开发新功能.",
			members: fakeAvatars(25),
			tags: ["React", "AntD"],
		},
		{
			icon: <Icon icon="logos:vue" size={40} />,
			name: "Vue.js 开发团队",
			desc: "Vue 及其生态的发展由一个国际化团队主导，以下是其中部分成员。",
			members: fakeAvatars(20),
			tags: ["Vue.js", "Developer"],
		},
		{
			icon: <Icon icon="logos:figma" size={40} />,
			name: "Figma 资源库",
			desc: "探索、安装、使用并二次创作设计师和开发者发布在 Figma 社区的海量插件与文件。",
			members: fakeAvatars(45),
			tags: ["UI/UX", "Figma"],
		},
		{
			icon: <Icon icon="logos:html-5" size={40} />,
			name: "新手入门",
			desc: "了解网站的基本原理、前端与后端的区别，以及如何使用代码编辑器，学习 HTML、CSS 等基础知识。",
			members: fakeAvatars(50),
			tags: ["CSS", "HTML"],
		},
		{
			icon: <Icon icon="logos:adobe-xd" size={40} />,
			name: "创意设计师",
			desc: "设计或产品团队不只是成员的集合，还包括每个人承担的角色与协作方式。",
			members: fakeAvatars(55),
			tags: ["Sketch", "XD"],
		},
	];
	return (
		<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
			{items.map((item) => (
				<Card key={item.name} className="flex w-full flex-col">
					<CardContent>
						<header className="flex w-full items-center">
							{item.icon}
							<span className="ml-4 text-xl opacity-70">{item.name}</span>

							<div className="ml-auto flex opacity-70">
								<Button variant="ghost" size="icon">
									<Icon icon="solar:star-line-duotone" size={18} />
								</Button>
								<Button variant="ghost" size="icon">
									<Icon icon="fontisto:more-v-a" size={18} />
								</Button>
							</div>
						</header>
						<main className="my-4 opacity-70">{item.desc}</main>
						<footer className="flex w-full items-center">
							{item.members.slice(0, 4).map((memberAvatar) => (
								<Avatar key={memberAvatar}>
									<AvatarImage src={memberAvatar} />
								</Avatar>
							))}
							<div className="ml-auto flex items-center gap-1">
								{item.tags.map((tag) => (
									<Badge key={tag} variant="info">
										{tag}
									</Badge>
								))}
							</div>
						</footer>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
