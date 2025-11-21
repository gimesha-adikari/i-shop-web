"use client";

import axios, { AxiosInstance } from "axios";

const http: AxiosInstance = axios.create({
    baseURL: "/api",
    withCredentials: true, // send httpOnly cookies (access + refresh)
    headers: { "Content-Type": "application/json" },
});

export default http;
