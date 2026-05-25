
export interface UserRequest  {
    id?: number;
    user_id?: number;
    role_id?: number;
    username?: string;
    email?: string;
    first_name?: string;
    last_name?: string;
    gender?: string;
    phone?: string;
    date_of_birth: string;
    created_at?: string;
    updated_at?: string; 
    is_active?: boolean;
}
