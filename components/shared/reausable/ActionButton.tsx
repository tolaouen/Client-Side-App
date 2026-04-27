import { Button } from "@/components/ui/button";

interface Props {
	cancel: string;
	title: string;
	loading: React.ReactNode;
	disabled: boolean;
	onSubmit: () => void;
}

function ActionButton({ cancel, title, disabled, onSubmit }: Props) {
	return (
		<div className="flex flex-row justify-end gap-2">
			<Button variant={"default"} className="rounded-sm">
				{cancel}
			</Button>
			<Button
				variant={"default"}
				className="bg-blue-600 text-white rounded-sm w-[80px]"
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
