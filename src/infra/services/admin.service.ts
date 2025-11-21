import http from "@/lib/http/axios";

export class AdminService {
    base = "/api/admin";

    async consoleLogin(emailOrUsername: string, password: string) {
        const url = `${this.base}/console/login`;
        const res = await http.post(url, null, {
            params: { emailOrUsername, password },
        });
        return res.data;
    }

    async verifyConsoleOtp(code: string) {
        const url = `${this.base}/console/login/verify`;
        const res = await http.post(url, null, { params: { code } });
        return res.data;
    }

    async logoutConsole() {
        const url = `${this.base}/console/logout`;
        return http.post(url);
    }

    async listUsers(page = 0, size = 20) {
        const url = `${this.base}/users?page=${page}&size=${size}`;
        const res = await http.get(url);
        return res.data;
    }

    async createUser(payload: any) {
        const url = `${this.base}/users`;
        const res = await http.post(url, payload);
        return res.data;
    }

    async listAudits(page = 0, size = 20) {
        const url = `${this.base}/audits?page=${page}&size=${size}`;
        const res = await http.get(url);
        return res.data;
    }
}
