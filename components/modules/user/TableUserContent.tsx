// ✅ Correct
import { TableCell, TableBody, TableRow } from "@/components/ui/table";

interface Props {
	id: string;
	username: string;
	email: string;
	phone: string;
	role: string;
}

export default function TableUserContent({
	id,
	username,
	email,
	phone,
	role,
}: Props) {
	return (
		<TableBody>
			<TableRow>
				<TableCell className="text-center border-r">{id}</TableCell>
				<TableCell>{username}</TableCell>
				<TableCell>{email}</TableCell>
				<TableCell>{phone}</TableCell>
				<TableCell>{role}</TableCell>
				<TableCell>{/* Action buttons here */}</TableCell>
			</TableRow>
		</TableBody>
	);
}
