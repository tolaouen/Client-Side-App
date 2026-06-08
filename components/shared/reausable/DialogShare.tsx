import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

interface DialogProps {
	title: string;
	size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
	triggers?: React.ReactNode;
	content: React.ReactNode;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onClose?: () => void;
}

const sizeClasses = {
  sm:   "w-full sm:max-w-sm",
  md:   "w-full sm:max-w-lg",
  lg:   "w-full sm:max-w-2xl",
  xl:   "w-full sm:max-w-4xl",
  "2xl": "w-full sm:max-w-5xl",
  "3xl": "w-full sm:max-w-6xl",
  full: "w-full sm:max-w-[95vw]",
};

export default function DialogForm({
	title,
	content,
	triggers,
	size = "md",
	open,
	onOpenChange,
}: DialogProps) {
	return (
		<>
			{triggers && (
				<div onClick={() => onOpenChange(true)}>{triggers}</div>
			)}
			<Dialog open={open} onOpenChange={onOpenChange}>
				<DialogContent
					aria-describedby={undefined}
					onInteractOutside={(e) => e.preventDefault()}
					className={`
						${sizeClasses[size]}
						rounded-sm p-4 sm:p-6
						max-h-[90vh] overflow-y-auto
						[&>button]:bg-red-600 [&>button]:rounded-sm [&>button]:hover:bg-red-600
					`}
				>
					<DialogHeader className="mb-5 fixed px-6 pt-2">
						<DialogTitle className="text-xl sm:text-2xl">
							{title}
						</DialogTitle>
						<DialogDescription />
					</DialogHeader>
					<div className="mt-10">{content}</div>
					
				</DialogContent>
			</Dialog>
		</>
	);
}