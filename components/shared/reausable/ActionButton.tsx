import { Button } from "@/components/ui/button";

interface Props {
	cancel: React.ReactNode;
	title: React.ReactNode;
	loading: React.ReactNode;
	disabled: boolean;
	onSubmit: () => void;
}

function ActionButton({ cancel, title, disabled, onSubmit }: Props) {
	return (
		<div className="flex flex-row gap-2">
			<Button variant={"default"} className="rounded-sm">
				{cancel}
			</Button>
			<Button
				variant={"default"}
				className="bg-blue-600 text-white rounded-sm"
				disabled={disabled}
				onClick={onSubmit}>
				{title}
			</Button>
		</div>
	);
}

interface ButtonProps {
	icon: React.ReactNode;
	title: string;
}

function ButtonShare({ icon, title }: ButtonProps) {
	return (
		<Button className="rounded-sm" variant={"secondary"}>
			{icon} {title}
		</Button>
	);
}

export { ActionButton, ButtonShare };
