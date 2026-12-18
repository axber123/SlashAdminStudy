import Editor from "@/components/editor";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/card";
import { useState } from "react";

export default function EditorPage() {
	const [quillSimple, setQuillSimple] = useState("");
	const [quillFull, setQuillFull] = useState("");

	return (
		<>
			<Button variant="link" asChild className="mb-4 block">
				<a href="https://github.com/zenoamaro/react-quill" target="_blank" rel="noreferrer">
					https://github.com/zenoamaro/react-quill
				</a>
			</Button>
			<Card title="简易编辑器">
				<CardHeader>
					<CardTitle>简易编辑器</CardTitle>
				</CardHeader>
				<CardContent>
					<Editor id="sample-editor" sample value={quillSimple} onChange={setQuillSimple} />
				</CardContent>
			</Card>
			<div className="h-10" />
			<Card title="完整编辑器">
				<CardHeader>
					<CardTitle>完整编辑器</CardTitle>
				</CardHeader>
				<CardContent>
					<Editor id="full-editor" value={quillFull} onChange={setQuillFull} />
				</CardContent>
			</Card>
		</>
	);
}
