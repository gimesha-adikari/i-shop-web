export interface UserResponse {
    id: number;
    email: string;
    fullName: string;
    phoneNumber?: string | null;
    status: string;
    role: string;
    message?: string;
}
