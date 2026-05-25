import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";

interface DialogProps {
	title: string;
	width?: number;
	height?: number;
	triggers?: React.ReactNode;
	content: React.ReactNode;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onClose?: () => void;
}

export default function DialogForm({
	title,
	content,
	triggers,
	width = 600,
	height = 400,
	open,
	onOpenChange,
	onClose,
}: DialogProps) {
	return (
		<>
			<div onClick={() => onOpenChange(true)}>{triggers}</div>
			<Dialog open={open} onOpenChange={onOpenChange}>
				<DialogContent
					aria-describedby={undefined}
					onInteractOutside={(e) => e.preventDefault()} //  block click outside
					style={{
						width,
						maxWidth: width,
						height: "auto",
						maxHeight: "90vh",
						overflowY: "auto",
					}}
					className="rounded-sm p-6 absolute top-[340px] [&>button]:bg-[#009efa] [&>button]:rounded-full">
					<DialogHeader className="mb-5">
						<DialogTitle className="text-2xl">{title}</DialogTitle>
						<DialogDescription></DialogDescription>
					</DialogHeader>
					{content}
				</DialogContent>
			</Dialog>
		</>
	);
}
