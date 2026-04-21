"use client";
import { redirect } from "next/navigation";

export const LogoutRedirectTo = async () => {
	redirect("/login");
};
