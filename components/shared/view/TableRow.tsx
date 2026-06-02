import { Label } from "@/components/ui/label";

interface TableRowProps {
	value: React.ReactNode;
	label: string;
	icon?: React.ReactNode;
}

export default function TableRow ({ value, label, icon }: TableRowProps) {
	return (
		<>
			<div className="flex flex-row gap-2">
				<span>{icon}</span>
				<Label className="text-xl">{label}:</Label>

				<p className="text-lg">{value}</p>
			</div>
		</>
	);
}
