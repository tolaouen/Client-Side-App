import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Control, FieldValues, Path } from "react-hook-form";

type FormInputProps<T extends FieldValues> = {
	control: Control<T>;
	name: Path<T>;
	label: string;
	require?: string;
	placeholder?: string;
	type?: "text" | "number" | "email" | "password";
};

export function FormInput<T extends FieldValues>({
	control,
	name,
	label,
	placeholder,
	type,
	require,
}: FormInputProps<T>) {
	return (
		<FormField
			control={control}
			name={name}
			render={({ field }) => (
				<FormItem>
					<FormLabel className="text-lg">{label}<span className="text-red-500">{require}</span></FormLabel>

					<FormControl>
						<Input
							type={type}
							placeholder={placeholder}
							className="py-6 rounded-sm"
							value={field.value ?? ""}
							onChange={(e) => {
								let value: any = e.target.value;

								if (type === "number") {
									value =
										e.target.value === "" ? undefined : Number(e.target.value);
								}

								field.onChange(value);
							}}
						/>
					</FormControl>

					<FormMessage />
				</FormItem>
			)}
		/>
	);
}
