import { Button } from "@/components/ui/button";
import { LoadingButton } from "@/components/contents/loading/loading-button";

interface Props {
	cancel: string;
	title: string;
	loading?: React.ReactNode;
	disabled: boolean;
	onSubmit: () => void;
	onCancel?: () => void;
}

function ActionButton({
	cancel,
	title,
	disabled,
	onSubmit,
	onCancel,
}: Props) {
	return (
		<div className="flex flex-row justify-end gap-2">
			<Button
				type="button"
				variant={"default"}
				className="rounded-sm bg-red-500 text-white"
				onClick={onCancel}>
				{cancel}
			</Button>
			<Button
				type="submit"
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
