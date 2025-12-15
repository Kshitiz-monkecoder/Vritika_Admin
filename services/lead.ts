import {
    Lead,
    CreateLeadRequest,
    UpdateLeadRequest,
    LeadListResponse
} from "@/types/lead"
import { getAuthHeaders } from "@/lib/auth"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

// Get all leads with pagination
export async function getLeads(page = 1, limit = 10): Promise<LeadListResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/leads?page=${page}&limit=${limit}`, {
            method: 'GET',
            headers: getAuthHeaders(),
        })

        if (!response.ok) {
            throw new Error(`Failed to fetch leads: ${response.statusText}`)
        }

        const data = await response.json()
        return data
    } catch (error) {
        console.error('Error fetching leads:', error)
        throw error
    }
}

// Get single lead by ID
export async function getLeadById(id: string): Promise<Lead> {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/leads/${id}`, {
            method: 'GET',
            headers: getAuthHeaders(),
        })

        if (!response.ok) {
            throw new Error(`Failed to fetch lead: ${response.statusText}`)
        }

        const data = await response.json()
        return data.data
    } catch (error) {
        console.error('Error fetching lead:', error)
        throw error
    }
}

// Create new lead
export async function createLead(leadData: CreateLeadRequest): Promise<Lead> {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/leads`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(leadData),
        })

        if (!response.ok) {
            const errorData = await response.json()
            throw new Error(errorData.message || `Failed to create lead: ${response.statusText}`)
        }

        const data = await response.json()
        return data.data
    } catch (error) {
        console.error('Error creating lead:', error)
        throw error
    }
}

// Update lead
export async function updateLead(id: string, leadData: UpdateLeadRequest): Promise<Lead> {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/leads/${id}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(leadData),
        })

        if (!response.ok) {
            const errorData = await response.json()
            throw new Error(errorData.message || `Failed to update lead: ${response.statusText}`)
        }

        const data = await response.json()
        return data.data
    } catch (error) {
        console.error('Error updating lead:', error)
        throw error
    }
}

// Delete lead
export async function deleteLead(id: string): Promise<void> {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/leads/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        })

        if (!response.ok) {
            const errorData = await response.json()
            throw new Error(errorData.message || `Failed to delete lead: ${response.statusText}`)
        }
    } catch (error) {
        console.error('Error deleting lead:', error)
        throw error
    }
}
