import { LogoutButton } from "./signout-mode";
import { ThemeSwitchMode } from "./ThemSwitchMode";

export default function SettingsClient() {
	return (
		<div>
			<ThemeSwitchMode />
			<LogoutButton />
		</div>
	);
}
