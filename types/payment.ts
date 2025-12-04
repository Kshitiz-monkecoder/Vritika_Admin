export interface PhonePeResponse {
    redirectUrl: string
    responseCode: string
    responseMessage: string
}

export interface SalesPerson {
    _id: string
    name: string
    phoneNumber: string
    email: string
    address: string
    verify: boolean
    level: number
}

export interface Payment {
    _id: string
    orderId: string
    salesPersonId: string
    customerId: string
    adminId: string
    rootAdminId: string
    amount: number
    currency: string
    transactionId: string
    merchantTransactionId: string
    phoneNumber: string
    paymentStatus: "PENDING" | "SUCCESS" | "FAILED"
    paymentMethod: string
    orderStatus: string
    initiatedAt: string
    paymentType?: string
    percentage?: number
    createdAt: string
    updatedAt: string
    phonePeResponse?: PhonePeResponse
    salesPerson?: SalesPerson | SalesPerson[]
}

export interface PaymentStatistics {
    total: {
        _id: null
        totalTransactions: number
        totalAmount: number
    }
    paymentStatusBreakdown: Array<{
        _id: string
        count: number
        amount: number
    }>
    orderStatusBreakdown: Array<{
        _id: string
        count: number
        amount: number
    }>
    successful: {
        _id: null
        count: number
        totalAmount: number
    }
}
