// Login types
export interface LoginRequest extends Record<string, unknown> {
	username: string;
	password: string;
}

export interface LoginResponse {
	success: boolean;
	access_token?: string;
	token?: string;
	message?: string;
}


export type LoginParams = {
  email: string;
  password: string;
};

export type RegisterParams = {
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  // phone: string;
  password: string;
  verify_password: string;
};
