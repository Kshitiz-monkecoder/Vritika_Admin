export interface Admin {
    _id: string
    name: string
    phone: string
    email: string
    adminType: "Organisation" | "Individual"
    gstNo?: string
    contactPersonName?: string
    address?: string
    aadharCardNo?: string
    aadharCardImage?: string[]
    panCardNo?: string
    panCardImage?: string[]
    bankAccountNo?: string
    ifscCode?: string
    bankHolderName?: string
    passbookImage?: string
    password?: string
    createdAt?: string
    updatedAt?: string
}

export interface AdminProfile extends Admin {
    wallet: number
    holdingWallet: number
    userType: "Admin" | "SuperAdmin" | "SubAdmin"
    code: string
    image?: string
    createdBy: string | null
    level: number
    isDeleted: boolean
    __v?: number
}

export interface AdminProfileResponse {
    status: boolean
    data: AdminProfile
    message: string
}

export interface CreateAdminRequest {
    name: string
    phone: string
    email: string
    adminType: "Organisation" | "Individual"
    gstNo?: string
    contactPersonName?: string
    address?: string
    aadharCardNo?: string
    aadharCardImage?: string[]
    panCardNo?: string
    panCardImage?: string[]
    bankAccountNo?: string
    ifscCode?: string
    bankHolderName?: string
    passbookImage?: string
    password: string
}

export interface UpdateAdminRequest {
    name?: string
    phone?: string
    email?: string
    adminType?: "Organisation" | "Individual"
    gstNo?: string
    contactPersonName?: string
    address?: string
    aadharCardNo?: string
    aadharCardImage?: string[]
    panCardNo?: string
    panCardImage?: string[]
    bankAccountNo?: string
    ifscCode?: string
    bankHolderName?: string
    passbookImage?: string
}

export interface PaginatedAdminsResponse {
    status: boolean
    data: {
        page: number
        limit: number
        totalData: number
        data: Admin[]
    }
    message: string
}

export interface AdminPaginationParams {
    page?: number
    limit?: number
}