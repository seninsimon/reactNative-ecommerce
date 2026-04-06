import { api } from "./client";

export const createOrderAPI = (data: any) =>
    api.post("/payment/create-order", data);

export const verifyPaymentAPI = (data: any) =>
    api.post("/payment/verify-payment", data);