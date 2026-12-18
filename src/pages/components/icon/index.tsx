import { Icon } from "@/components/icon";
import { themeVars } from "@/theme/theme.css";
import { Button } from "@/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/card";

export default function IconPage() {
	return (
		<>
			<Card title="Iconify 图标" className="mb-4">
				<CardHeader>
					<CardTitle>Iconify 图标</CardTitle>
					<CardDescription>
						<span className="mr-1">简洁美观的开源图标库，了解更多信息请</span>
						<Button variant="link" asChild>
							<a href="https://iconify.design/" target="_blank" rel="noreferrer">
								点击这里
							</a>
						</Button>
					</CardDescription>
				</CardHeader>

				<CardContent>
					<p className="mt-2">
						<code className="text-info">{` <Icon icon="solar:emoji-funny-square-bold-duotone" size={24} color={colorPrimary} /> `}</code>
					</p>

					<div className="mt-4 flex gap-4">
						<Icon
							icon="solar:emoji-funny-square-bold-duotone"
							size={24}
							color={themeVars.colors.palette.primary.default}
						/>
						<Icon
							icon="solar:emoji-funny-square-bold-duotone"
							size={24}
							color={themeVars.colors.palette.info.default}
						/>
						<Icon
							icon="solar:emoji-funny-square-bold-duotone"
							size={24}
							color={themeVars.colors.palette.success.default}
						/>
						<Icon
							icon="solar:emoji-funny-square-bold-duotone"
							size={24}
							color={themeVars.colors.palette.warning.default}
						/>
						<Icon
							icon="solar:emoji-funny-square-bold-duotone"
							size={24}
							color={themeVars.colors.palette.error.default}
						/>
					</div>
				</CardContent>
			</Card>

			<Card title="本地图标">
				<CardHeader>
					<CardTitle>本地图标</CardTitle>
					<CardDescription>
						<span className="mr-1">了解更多信息请</span>
						<Button variant="link" asChild>
							<a
								href="https://iconify.design/docs/icon-components/react/add-icon.html"
								target="_blank"
								rel="noreferrer"
							>
								点击这里
							</a>
						</Button>
					</CardDescription>
				</CardHeader>

				<CardContent>
					<p className="mt-2">
						<code className="text-info">{`<Icon icon="local:ic-workbench" size={24} color={colorPrimary} />`}</code>
					</p>

					<div className="mt-4 flex gap-4">
						<Icon icon="local:ic-workbench" size={24} color={themeVars.colors.palette.primary.default} />
						<Icon icon="local:ic-workbench" size={24} color={themeVars.colors.palette.info.default} />
						<Icon icon="local:ic-workbench" size={24} color={themeVars.colors.palette.success.default} />
						<Icon icon="local:ic-workbench" size={24} color={themeVars.colors.palette.warning.default} />
						<Icon icon="local:ic-workbench" size={24} color={themeVars.colors.palette.error.default} />
					</div>
				</CardContent>
			</Card>
		</>
	);
}
