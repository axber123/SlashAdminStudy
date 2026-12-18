import { Button } from "@/ui/button";
import { Card, CardContent, CardFooter } from "@/ui/card";
import { Switch } from "@/ui/switch";
import { toast } from "sonner";

export default function NotificationsTab() {
	const handleClick = () => {
		toast.success("更新成功！");
	};
	return (
		<Card>
			<CardContent className="grid grid-cols-1 gap-4 lg:grid-cols-2">
				<div className="flex-1">
					<h4>活动</h4>
					<p className="text-text-secondary">管理你的活动通知偏好。</p>
				</div>
				<div className="flex-2">
					<div className="flex w-full flex-col gap-4 rounded-lg px-6 py-8 bg-bg-neutral">
						<div className="flex w-full justify-between">
							<div>有人回复我的表单时，通过邮件通知我</div>
							<Switch defaultChecked />
						</div>
						<div className="flex w-full justify-between">
							<div>有人评论我的文章时，通过邮件通知我</div>
							<Switch />
						</div>
						<div className="flex w-full justify-between">
							<div>有人关注我时，通过邮件通知我</div>
							<Switch defaultChecked />
						</div>
					</div>
				</div>

				<div className="flex-1">
					<h4>应用</h4>
					<p className="text-text-secondary">管理你的应用通知偏好。</p>
				</div>
				<div className="flex-2">
					<div className="flex w-full flex-col gap-4 rounded-lg px-6 py-8 bg-bg-neutral">
						<div className="flex w-full justify-between">
							<div>新闻与公告</div>
							<Switch />
						</div>
						<div className="flex w-full justify-between">
							<div>每周产品更新</div>
							<Switch defaultChecked />
						</div>
						<div className="flex w-full justify-between">
							<div>每周博客摘要</div>
							<Switch />
						</div>
					</div>
				</div>
			</CardContent>
			<CardFooter className="flex w-full justify-end">
				<Button onClick={handleClick}>保存修改</Button>
			</CardFooter>
		</Card>
	);
}
