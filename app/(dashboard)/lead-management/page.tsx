"use client"

import { useState, useEffect } from "react"
import { createLeadColumns } from "./components/columns"
import { DataTable } from "@/components/data-table"
import { deleteLead, getLeads } from "@/services/lead"
import { Lead } from "@/types/lead"
import { LeadDetailDialog } from "./components/lead-detail-dialog"
import { LeadEditDialog } from "./components/lead-edit-dialog"
import { LeadAddDialog } from "./components/lead-add-dialog"
import { useToast } from "@/hooks/use-toast"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export default function LeadManagementPage() {
    const { toast } = useToast()
    const [leads, setLeads] = useState<Lead[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null)
    const [editingLeadId, setEditingLeadId] = useState<string | null>(null)
    const [isAddingLead, setIsAddingLead] = useState(false)
    const [deletingLead, setDeletingLead] = useState<Lead | null>(null)
    const [isDeleting, setIsDeleting] = useState(false)

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [totalCount, setTotalCount] = useState(0)

    const loadLeads = async (page = currentPage, limit = pageSize) => {
        try {
            setLoading(true)
            const response = await getLeads(page, limit)
            setLeads(response.data?.data || [])
            setTotalCount(response.data?.totalData || 0)
            setCurrentPage(response.data?.page || 1)
            setError(null)
        } catch (err: unknown) {
            console.error("Error loading leads:", err)
            const errorMessage = err instanceof Error ? err.message : "Failed to load leads"
            setError(errorMessage)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadLeads()
    }, [])

    const handleAddLead = () => {
        setIsAddingLead(true)
    }

    const handleRowClick = (lead: Lead) => {
        setSelectedLeadId(lead._id)
    }

    const handleEdit = (lead: Lead) => {
        setEditingLeadId(lead._id)
    }

    const handleDelete = (lead: Lead) => {
        setDeletingLead(lead)
    }

    const confirmDelete = async () => {
        if (!deletingLead) return

        setIsDeleting(true)
        try {
            await deleteLead(deletingLead._id)
            setDeletingLead(null)

            // Check if this was the last item on the current page and we're not on page 1
            const remainingItemsOnPage = leads.length - 1
            if (remainingItemsOnPage === 0 && currentPage > 1) {
                // Go to the previous page
                setCurrentPage(currentPage - 1)
                loadLeads(currentPage - 1, pageSize)
            } else {
                // Reload current page
                loadLeads(currentPage, pageSize)
            }

            toast({
                title: "Success",
                description: "Lead deleted successfully",
                variant: "success"
            })
        } catch (error: unknown) {
            console.error("Error deleting lead:", error)
            toast({
                title: "Error deleting lead",
                description: error instanceof Error ? error.message : 'Unknown error',
                variant: "destructive"
            })
        } finally {
            setIsDeleting(false)
        }
    }

    const handlePageChange = (page: number, newPageSize: number) => {
        if (newPageSize !== pageSize) {
            setPageSize(newPageSize)
            setCurrentPage(1) // Reset to first page when page size changes
            loadLeads(1, newPageSize)
        } else {
            setCurrentPage(page)
            loadLeads(page, newPageSize)
        }
    }

    const handleEditSuccess = () => {
        // Reload leads after successful edit - stay on current page
        loadLeads(currentPage, pageSize)
    }

    const handleAddSuccess = () => {
        // Reload leads after successful add - go to first page to see the new lead
        setCurrentPage(1)
        loadLeads(1, pageSize)
    }

    const leadColumns = createLeadColumns({
        onEdit: handleEdit,
        onDelete: handleDelete
    })

    return (
        <>
            <DataTable
                columns={leadColumns}
                data={leads}
                searchKey="leadId"
                searchPlaceholder="Search leads..."
                onAdd={handleAddLead}
                addButtonText="Add Lead"
                loading={loading}
                error={error}
                onRowClick={handleRowClick}
                paginationMode="server"
                totalCount={totalCount}
                currentPage={currentPage}
                pageSize={pageSize}
                onPageChange={handlePageChange}
            />

            <LeadDetailDialog
                leadId={selectedLeadId}
                open={!!selectedLeadId}
                onClose={() => setSelectedLeadId(null)}
            />

            <LeadEditDialog
                leadId={editingLeadId}
                open={!!editingLeadId}
                onClose={() => setEditingLeadId(null)}
                onSuccess={handleEditSuccess}
            />

            <LeadAddDialog
                open={isAddingLead}
                onClose={() => setIsAddingLead(false)}
                onSuccess={handleAddSuccess}
            />

            {/* Delete Confirmation Dialog */}
            <Dialog open={!!deletingLead} onOpenChange={(open) => !open && setDeletingLead(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Confirm Delete</DialogTitle>
                    </DialogHeader>
                    <div className="py-4">
                        <p>Are you sure you want to delete the lead &ldquo;{deletingLead?.leadId}&rdquo;?</p>
                        <p className="text-sm text-muted-foreground mt-2">
                            This action cannot be undone.
                        </p>
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setDeletingLead(null)}
                            disabled={isDeleting}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={confirmDelete}
                            disabled={isDeleting}
                        >
                            {isDeleting ? "Deleting..." : "Delete"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}
