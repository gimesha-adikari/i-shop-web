import axios from "axios";

export class AdminService {
    base = "/api/admin";

    async consoleLogin(emailOrUsername: string, password: string) {
        const url = `${this.base}/console/login?emailOrUsername=${encodeURIComponent(emailOrUsername)}&password=${encodeURIComponent(password)}`;
        const res = await axios.post(url);
        return res.data;
    }

    async verifyConsoleOtp(code: string) {
        const url = `${this.base}/console/login/verify?code=${encodeURIComponent(code)}`;
        const res = await axios.post(url);
        return res.data;
    }

    async logoutConsole() {
        const url = `${this.base}/console/logout`;
        return axios.post(url);
    }

    async listUsers(page = 0, size = 20) {
        const url = `${this.base}/users?page=${page}&size=${size}`;
        const res = await axios.get(url);
        return res.data;
    }

    async createUser(payload: any) {
        const url = `${this.base}/users`;
        const res = await axios.post(url, payload);
        return res.data;
    }

    async listAudits(page = 0, size = 20) {
        const url = `${this.base}/audits?page=${page}&size=${size}`;
        const res = await axios.get(url);
        return res.data;
    }
}
