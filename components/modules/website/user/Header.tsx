"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, User, CirclePlus } from "lucide-react";

type Props = {
  onSearch: (keyword: string) => void;
};

export default function HeaderUser({ onSearch }: Props) {
	const [inputId, setInputId] = React.useState("");

	const handleSearch = () => {
		if (!inputId) return;
		onSearch(inputId);  
	};

	return (
		<div>
			<div className="flex flex-row  items-center gap-2">
				<div className="flex flex-row items-center gap-1">
					<Input
						placeholder="Search........"
						className="rounded-sm h-8 lg:w-[300px]"
						type="search"
						value={inputId}
						onChange={(e) => setInputId(e.target.value)}
						onKeyDown={(e) => e.key === "Enter" && handleSearch()}
					/>
					<Button
						onClick={handleSearch}
						variant="default"
						className="bg-blue-600 text-white rounded-sm">
						<Search />
					</Button>
				</div>
			</div>
		</div>
	);
}
