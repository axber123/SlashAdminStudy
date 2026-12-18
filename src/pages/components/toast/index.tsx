import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/card";
import { toast } from "sonner";

export default function ToastPage() {
	const promise = () => new Promise((resolve) => setTimeout(() => resolve({ name: "Sonner" }), 2000));

	const handleSubmit = () => {
		toast.promise(promise, {
			loading: "加载中...",
			success: (data: any) => {
				return `${data.name} 提示已添加`;
			},
			error: "错误",
		});
	};
	return (
		<div className=" grid grid-cols-1 md:grid-cols-2 gap-4">
			<Card title="基础" className="flex-none text- lg:flex-1 bg-">
				<CardHeader>
					<CardTitle>基础</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="flex flex-wrap gap-4">
						<Button variant="outline" onClick={() => toast("默认提示", {})}>
							默认
						</Button>
						<Button
							variant="ghost"
							className="bg-info!"
							onClick={() =>
								toast.info("信息提示", {
									description: "这里是提示的详细描述信息",
								})
							}
						>
							信息
						</Button>
						<Button variant="ghost" className="bg-success!" onClick={() => toast.success("成功提示")}>
							成功
						</Button>
						<Button variant="ghost" className="bg-warning!" onClick={() => toast.warning("警告提示")}>
							警告
						</Button>
						<Button variant="ghost" className="bg-error!" onClick={() => toast.error("错误提示")}>
							错误
						</Button>
					</div>
				</CardContent>
			</Card>
			<Card title="带操作按钮">
				<CardHeader>
					<CardTitle>带操作按钮</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="flex flex-wrap gap-4">
						<Button
							variant="outline"
							onClick={() =>
								toast("默认提示", {
									cancel: {
										label: "取消",
										onClick: () => {},
									},
									action: {
										label: "确认",
										onClick: () => {},
									},
								})
							}
						>
							默认
						</Button>
						<Button
							variant="ghost"
							className="bg-info!"
							onClick={() =>
								toast.info("信息提示", {
									action: {
										label: "确认",
										onClick: () => {},
									},
									cancel: {
										label: "取消",
										onClick: () => {},
									},
								})
							}
						>
							信息
						</Button>
						<Button
							variant="ghost"
							className="bg-success!"
							onClick={() =>
								toast.success("成功提示", {
									action: {
										label: "确认",
										onClick: () => {},
									},
									cancel: {
										label: "取消",
										onClick: () => {},
									},
								})
							}
						>
							成功
						</Button>
						<Button
							variant="ghost"
							className="bg-warning!"
							onClick={() =>
								toast.warning("警告提示", {
									action: {
										label: "确认",
										onClick: () => {},
									},
									cancel: {
										label: "取消",
										onClick: () => {},
									},
								})
							}
						>
							警告
						</Button>
						<Button
							variant="ghost"
							className="bg-error!"
							onClick={() =>
								toast.error("错误提示", {
									action: {
										label: "确认",
										onClick: () => {},
									},
									cancel: {
										label: "取消",
										onClick: () => {},
									},
								})
							}
						>
							错误
						</Button>
					</div>
				</CardContent>
			</Card>

			<Card title="弹出位置">
				<CardHeader>
					<CardTitle>弹出位置</CardTitle>
				</CardHeader>
				<CardContent>
					<div className="flex flex-wrap gap-4">
						<Button variant="outline" onClick={() => toast.info("信息提示", { position: "top-left" })}>
							左上角
						</Button>
						<Button variant="outline" onClick={() => toast.info("信息提示", { position: "top-center" })}>
							顶部居中
						</Button>
						<Button variant="outline" onClick={() => toast.info("信息提示", { position: "top-right" })}>
							右上角
						</Button>
						<Button variant="outline" onClick={() => toast.info("信息提示", { position: "bottom-right" })}>
							右下角
						</Button>
						<Button variant="outline" onClick={() => toast.info("信息提示", { position: "bottom-center" })}>
							底部居中
						</Button>
						<Button variant="outline" onClick={() => toast.info("信息提示", { position: "bottom-left" })}>
							左下角
						</Button>
					</div>
				</CardContent>
			</Card>
			<Card title="异步 Promise">
				<CardHeader>
					<CardTitle>异步 Promise</CardTitle>
				</CardHeader>
				<CardContent>
					<Button variant="outline" onClick={handleSubmit}>
						提交
					</Button>
				</CardContent>
			</Card>
		</div>
	);
}
