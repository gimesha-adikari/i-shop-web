import axios, { AxiosInstance } from "axios";

export class AuthService {
    private http: AxiosInstance;

    constructor(http?: AxiosInstance) {
        this.http = http ?? axios.create({ baseURL: process.env.NEXT_PUBLIC_API_BASE });
    }

    async login(body: { usernameOrEmail: string; password: string }) {
        const res = await this.http.post("/api/auth/login", body);
        return res.data;
    }

    async register(body: {
        username: string;
        email: string;
        password: string;
        fullName: string;
        phoneNumber: string;
    }) {
        const res = await this.http.post("/api/auth/register", body);
        return res.data;
    }

    async verify(token: string) {
        const res = await this.http.get(`/api/auth/verify?token=${token}`);
        return res.data;
    }

    async refresh(refreshToken: string) {
        const res = await this.http.post("/api/auth/refresh", { refreshToken });
        return res.data;
    }

    async logout(refreshToken: string) {
        await this.http.post("/api/auth/logout", { refreshToken });
    }
}
