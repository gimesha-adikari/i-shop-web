import { apiClient } from "@/infra/http";
import type { UserResponse } from "@/features/auth/interfaces/dto";

export interface LoginRequest {
    usernameOrEmail: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    username: string;
    password: string;
    fullName?: string;
}

export interface LoginResponse {
    accessToken: string | null;
    expiresAt: string | null;
    refreshToken: string | null;
    refreshExpiresAt: string | null;
    userDto: UserResponse | null;
}

export class AuthService {
    private http = apiClient;

    async register(payload: RegisterRequest): Promise<UserResponse> {
        const res = await this.http.post<LoginResponse | UserResponse>(
            "/auth/register",
            payload
        );
        const user = (res.data as any)?.userDto ?? res.data;
        return user as UserResponse;
    }

    async login(payload: LoginRequest): Promise<UserResponse> {
        const res = await this.http.post<LoginResponse>("/auth/login", payload);

        const data = res.data as any;
        const user: UserResponse | undefined =
            (data && data.userDto) ? data.userDto : data;

        if (user) {
            return user;
        }

        return this.me();
    }

    async me(): Promise<UserResponse> {
        const res = await this.http.get<UserResponse>("/auth/me");
        return res.data;
    }

    async refresh(): Promise<UserResponse> {
        const res = await this.http.post<LoginResponse>("/auth/refresh");
        const data = res.data as any;
        const user: UserResponse | undefined =
            (data && data.userDto) ? data.userDto : data;
        if (!user) {
            throw new Error("Failed to refresh session");
        }
        return user;
    }

    async logout(): Promise<void> {
        await this.http.post("/auth/logout");
    }

    async logoutAll(): Promise<void> {
        await this.http.post("/auth/logout-all");
    }
}

export const authService = new AuthService();
