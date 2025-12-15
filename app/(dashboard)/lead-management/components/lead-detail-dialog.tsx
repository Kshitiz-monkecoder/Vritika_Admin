"use client"

import { useEffect, useState } from "react"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { getLeadById } from "@/services/lead"
import { Lead } from "@/types/lead"
import { LoadingSpinner } from "@/components/ui/loading-components"

interface LeadDetailDialogProps {
    leadId: string | null
    open: boolean
    onClose: () => void
}

export function LeadDetailDialog({ leadId, open, onClose }: LeadDetailDialogProps) {
    const [lead, setLead] = useState<Lead | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (leadId && open) {
            loadLead()
        }
    }, [leadId, open])

    const loadLead = async () => {
        if (!leadId) return

        try {
            setLoading(true)
            const data = await getLeadById(leadId)
            setLead(data)
            setError(null)
        } catch (err) {
            console.error("Error loading lead:", err)
            setError(err instanceof Error ? err.message : "Failed to load lead")
        } finally {
            setLoading(false)
        }
    }

    const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
        switch (status) {
            case "TO DO":
                return "secondary"
            case "In Process":
                return "default"
            case "HOLD":
                return "destructive"
            case "Visited":
                return "outline"
            case "Done":
                return "outline"
            default:
                return "default"
        }
    }

    return (
        <Sheet open={open} onOpenChange={onClose}>
            <SheetContent className="sm:max-w-md">
                <SheetHeader>
                    <SheetTitle>Lead Details</SheetTitle>
                </SheetHeader>

                {loading && (
                    <div className="flex items-center justify-center py-8">
                        <LoadingSpinner />
                    </div>
                )}

                {error && (
                    <div className="text-red-600 py-4">{error}</div>
                )}

                {!loading && !error && lead && (
                    <div className="space-y-6 py-4">
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-sm font-medium text-muted-foreground">Lead ID</h3>
                                <p className="text-base mt-1 font-semibold">{lead.leadId}</p>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-muted-foreground">Status</h3>
                                <div className="mt-1">
                                    <Badge variant={getStatusVariant(lead.status)}>
                                        {lead.status}
                                    </Badge>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-muted-foreground">Due Date</h3>
                                <p className="text-base mt-1">
                                    {new Date(lead.dueDate).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>

                            <div className="border-t pt-4">
                                <h3 className="text-sm font-medium text-muted-foreground mb-2">Assigned Salesperson</h3>
                                {lead.salesPersonDetails ? (
                                    <div className="space-y-2">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Name</p>
                                            <p className="text-base">{lead.salesPersonDetails.name}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Email</p>
                                            <p className="text-base">{lead.salesPersonDetails.email}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Phone</p>
                                            <p className="text-base">{lead.salesPersonDetails.phoneNumber}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-base">No salesperson assigned</p>
                                )}
                            </div>

                            <div className="border-t pt-4">
                                <h3 className="text-sm font-medium text-muted-foreground mb-2">Timeline</h3>
                                <div className="space-y-2">
                                    <div>
                                        <p className="text-sm text-muted-foreground">Created</p>
                                        <p className="text-base">
                                            {new Date(lead.createdAt).toLocaleString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Last Updated</p>
                                        <p className="text-base">
                                            {new Date(lead.updatedAt).toLocaleString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    )
}
