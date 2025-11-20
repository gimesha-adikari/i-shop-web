/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import axios, { AxiosError } from "axios";
import { getAuthStore } from "@/store/auth.store";
import { AuthService } from "@/infra/services/auth.service";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

const instance = axios.create({
    baseURL: API_BASE,
    headers: { "Content-Type": "application/json" },
    withCredentials: false,
});

let isRefreshing = false;
let failedQueue: Array<{
    resolve: (v?: any) => void;
    reject: (err?: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach((p) => {
        if (error) p.reject(error);
        else p.resolve(token);
    });
    failedQueue = [];
};

instance.interceptors.request.use((config) => {
    const auth = getAuthStore.getState();
    const token = auth.accessToken;
    if (token && config.headers) {
        config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
});

instance.interceptors.response.use(
    (res) => res,
    async (error: AxiosError & { config?: any }) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !originalRequest.url?.includes("/api/auth/refresh")
        ) {
            originalRequest._retry = true;

            const authStore = getAuthStore.getState();
            const refreshToken = authStore.refreshToken;

            if (!refreshToken) {
                // nothing to do
                authStore.clearAuth();
                return Promise.reject(error);
            }

            if (isRefreshing) {
                // queue the request
                return new Promise(function (resolve, reject) {
                    failedQueue.push({ resolve, reject });
                })
                    .then((token) => {
                        if (originalRequest.headers) {
                            originalRequest.headers["Authorization"] = "Bearer " + token;
                        }
                        return instance(originalRequest);
                    })
                    .catch((err) => Promise.reject(err));
            }

            isRefreshing = true;

            try {
                const authService = new AuthService(instance);
                const refreshResp = await authService.refresh(refreshToken);

                const newAccess = refreshResp.accessToken;
                const newRefresh = refreshResp.refreshToken ?? refreshToken;

                getAuthStore.getState().setTokens(newAccess, newRefresh);
                processQueue(null, newAccess);
                isRefreshing = false;

                if (originalRequest.headers) {
                    originalRequest.headers["Authorization"] = "Bearer " + newAccess;
                }
                return instance(originalRequest);
            } catch (err) {
                processQueue(err, null);
                isRefreshing = false;
                getAuthStore.getState().clearAuth();
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    }
);

export default instance;
