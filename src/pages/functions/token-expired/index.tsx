import demoService from "@/api/services/demoService";
import { Button } from "@/ui/button";
import { Card, CardContent } from "@/ui/card";
import { useMutation } from "@tanstack/react-query";

export default function TokenExpired() {
	const tokenExpiredMutation = useMutation({
		mutationFn: demoService.mockTokenExpired,
	});
	const mockTokenExpired = () => {
		tokenExpiredMutation.mutate();
	};
	return (
		<Card>
			<CardContent className="grid grid-cols-1 gap-4 lg:grid-cols-2">
				<div>
					<p>点击下方按钮，模拟登录凭证（Token）过期的场景。</p>
				</div>
				<div>
					<Button onClick={mockTokenExpired}>模拟 Token 过期</Button>
				</div>
			</CardContent>
		</Card>
	);
}
