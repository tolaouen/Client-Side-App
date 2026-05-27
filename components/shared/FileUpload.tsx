import { X } from "lucide-react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

type FileUploadProps = {
	label?: string;
	multiple?: boolean;
	accept?: string;
	value?: File[];
	onChange?: (files: File[]) => void;
	onBlur?: () => void;
};

export default function FileUpload({
	label = "Upload File",
	multiple = false,
	accept = "*",
	value = [],
	onChange,
	onBlur,
}: FileUploadProps) {
	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFiles = Array.from(event.target.files || []);
		onChange?.(selectedFiles);
	};

	const removeFile = (index: number) => {
		const updatedFiles = value.filter((_, i) => i !== index);
		onChange?.(updatedFiles);
	};

	return (
		<div className="space-y-4">
			<div className="space-y-2">
				<Label className="text-lg">{label}</Label>
				<Input
					type="file"
					multiple={multiple}
					accept={accept}
					onChange={handleChange}
					onBlur={onBlur}
					className="rounded-sm h-12"
				/>
			</div>

			{value.length > 0 && (
				<div className="space-y-2">
					{value.map((file, index) => (
						<div
							key={index}
							className="flex items-center justify-between rounded-lg px-2">
							<p className="text-sm">{file.name}</p>
							<button
								type="button"
								onClick={() => removeFile(index)}
								className="text-red-500 hover:text-red-600">
								<X className="h-4 w-4" />
							</button>
						</div>
					))}
				</div>
			)}
		</div>
	);
}
