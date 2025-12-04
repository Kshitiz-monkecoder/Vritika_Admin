import { Payment, PaymentStatistics } from "@/types/payment"
import { getAuthHeaders } from "@/lib/auth"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const getPaymentsPaginated = async ({ page = 1, limit = 10 }: { page?: number; limit?: number }) => {
    const response = await fetch(`${API_BASE_URL}/admin/payments?page=${page}&limit=${limit}`, {
        headers: getAuthHeaders(),
    })

    if (!response.ok) {
        throw new Error("Failed to fetch payments")
    }

    return response.json()
}

export const getPaymentById = async (id: string): Promise<{ status: boolean; data: Payment; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/admin/payments/${id}`, {
        headers: getAuthHeaders(),
    })

    if (!response.ok) {
        throw new Error("Failed to fetch payment details")
    }

    return response.json()
}

export const getPaymentStatistics = async (): Promise<{ status: boolean; data: PaymentStatistics; message: string }> => {
    const response = await fetch(`${API_BASE_URL}/admin/payments/statistics`, {
        headers: getAuthHeaders(),
    })

    if (!response.ok) {
        throw new Error("Failed to fetch payment statistics")
    }

    return response.json()
}
