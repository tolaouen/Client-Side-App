import { Spinner } from "@/components/ui/spinner";

export function LoadingButton() {
	return (
		<div className="flex items-center gap-6">
			<Spinner data-icon="inline-start" />
			Loading...
		</div>
	);
}
