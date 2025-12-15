export interface SalesPersonDetails {
    _id: string
    name: string
    phoneNumber: string
    email: string
}

export interface Lead {
    _id: string
    leadId: string
    dueDate: string
    status: "TO DO" | "In Process" | "HOLD" | "Visited" | "Done"
    salesPersonId: string
    adminId: string
    createdAt: string
    updatedAt: string
    __v: number
    salesPersonDetails: SalesPersonDetails
}

export interface CreateLeadRequest {
    leadId?: string
    dueDate: string
    status: string
    salesPersonId: string
}

export interface UpdateLeadRequest {
    leadId?: string
    dueDate?: string
    status?: string
    salesPersonId?: string
}

export interface LeadListResponse {
    status: boolean
    data: {
        page: number
        limit: number
        totalData: number
        data: Lead[]
    }
    message: string
}
