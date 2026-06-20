"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import { useSearchParams } from "next/navigation";

type Props = {
	onSearch: (keyword: string) => void;
	onReset: () => void;
};

export default function SearchShare({ onSearch, onReset }: Props) {
	const searchParams = useSearchParams();
	const keyword = searchParams.get("query") ?? "";

	const [inputId, setInputId] = React.useState(keyword);

	React.useEffect(() => {
		setInputId(keyword);
	}, [keyword]);

	const handleSearch = () => {
		if (!inputId.trim()) return;
		onSearch(inputId.trim());
	};

	const handleReset = () => {
		setInputId("");
		onReset();
	};

	return (
		<div className="flex flex-row items-center gap-1">
			<Input
				placeholder="Pres enter key to search"
				className="rounded-sm h-8 lg:w-[300px]"
				type="text"
				value={inputId}
				onChange={(e) => setInputId(e.target.value)}
				onKeyDown={(e) => e.key === "Enter" && handleSearch()}
			/>
			{keyword && (
				<Button variant="destructive" onClick={handleReset}>
					<X className="h-4 w-4" />
				</Button>
			)}
		</div>
	);
}
