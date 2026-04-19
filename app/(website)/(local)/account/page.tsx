"use client";
import { useGetCurrentUser } from "@/services/api";

export default function Account() {
	const { data: currentUser, isLoading, isError } = useGetCurrentUser();

	if (isLoading) return <p>Loading user information...</p>;
	if (isError) return <p>Failed to load user information.</p>;

	return (
		<main>
			<div className="max-w-2xl">
				<h1 className="text-3xl font-bold mb-6">Account</h1>

				{currentUser && (
					<div className="bg-card border border-border rounded-lg p-6 space-y-4">
						<div>
							<label className="text-sm font-medium text-muted-foreground">
								ID
							</label>
							<p className="text-lg">{currentUser.id}</p>
						</div>

						<div>
							<label className="text-sm font-medium text-muted-foreground">
								Username
							</label>
							<p className="text-lg">{currentUser.username}</p>
						</div>

						<div>
							<label className="text-sm font-medium text-muted-foreground">
								Email
							</label>
							<p className="text-lg">{currentUser.email}</p>
						</div>

						<div>
							<label className="text-sm font-medium text-muted-foreground">
								Phone
							</label>
							<p className="text-lg">{currentUser.phone}</p>
						</div>

						<div>
							<label className="text-sm font-medium text-muted-foreground">
								Role
							</label>
							<p className="text-lg">{currentUser.role_id}</p>
						</div>
					</div>
				)}
			</div>
		</main>
	);
}
