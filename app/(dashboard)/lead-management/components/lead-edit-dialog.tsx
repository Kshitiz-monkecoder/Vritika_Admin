"use client"

import { useState, useEffect } from "react"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { getLeadById, updateLead } from "@/services/lead"
import { getSalespersons } from "@/services/salesperson"
import { Lead, UpdateLeadRequest } from "@/types/lead"
import { Salesperson } from "@/types/salesperson"
import { useToast } from "@/hooks/use-toast"
import { LoadingSpinner } from "@/components/ui/loading-components"

interface LeadEditDialogProps {
    leadId: string | null
    open: boolean
    onClose: () => void
    onSuccess?: () => void
}

export function LeadEditDialog({ leadId, open, onClose, onSuccess }: LeadEditDialogProps) {
    const { toast } = useToast()
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [salesPersons, setSalesPersons] = useState<Salesperson[]>([])
    const [lead, setLead] = useState<Lead | null>(null)

    const [formData, setFormData] = useState({
        leadId: "",
        dueDate: "",
        status: "",
        salesPersonId: ""
    })

    const [fieldErrors, setFieldErrors] = useState({
        dueDate: "",
        salesPersonId: ""
    })

    // Load lead data and salespeople when dialog opens
    useEffect(() => {
        if (leadId && open) {
            setLoading(true)
            setFieldErrors({
                dueDate: "",
                salesPersonId: ""
            })

            // Load both lead data and salespeople
            Promise.all([
                getLeadById(leadId),
                getSalespersons()
            ])
                .then(([leadData, salesPersonsResponse]) => {
                    setLead(leadData)
                    const salesPersonsData = salesPersonsResponse || []
                    setSalesPersons(salesPersonsData)

                    // Populate form with lead data
                    setFormData({
                        leadId: leadData.leadId || "",
                        dueDate: leadData.dueDate ? new Date(leadData.dueDate).toISOString().split('T')[0] : "",
                        status: leadData.status || "TO DO",
                        salesPersonId: leadData.salesPersonId || ""
                    })
                })
                .catch((error) => {
                    console.error("Error loading lead:", error)
                    toast({
                        title: "Error",
                        description: "Failed to load lead data",
                        variant: "destructive"
                    })
                })
                .finally(() => setLoading(false))
        }
    }, [leadId, open])

    const handleInputChange = (field: keyof typeof formData, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
        // Clear field error when user types
        if (field in fieldErrors) {
            setFieldErrors(prev => ({
                ...prev,
                [field]: ""
            }))
        }
    }

    const validateForm = () => {
        const errors = {
            dueDate: "",
            salesPersonId: ""
        }

        let isValid = true

        if (!formData.dueDate) {
            errors.dueDate = "Due date is required"
            isValid = false
        }

        if (!formData.salesPersonId) {
            errors.salesPersonId = "Salesperson is required"
            isValid = false
        }

        setFieldErrors(errors)
        return isValid
    }

    const handleSave = async () => {
        if (!leadId || !validateForm()) {
            return
        }

        setSaving(true)

        try {
            const updateData: UpdateLeadRequest = {
                dueDate: formData.dueDate,
                status: formData.status,
                salesPersonId: formData.salesPersonId
            }

            // Only include leadId if it was changed
            if (formData.leadId.trim() && formData.leadId !== lead?.leadId) {
                updateData.leadId = formData.leadId.trim()
            }

            await updateLead(leadId, updateData)

            toast({
                title: "Success",
                description: "Lead updated successfully",
                variant: "success"
            })

            onSuccess?.()
            onClose()
        } catch (error) {
            console.error("Error updating lead:", error)
            toast({
                title: "Error updating lead",
                description: error instanceof Error ? error.message : 'Unknown error',
                variant: "destructive"
            })
        } finally {
            setSaving(false)
        }
    }

    return (
        <Sheet open={open} onOpenChange={onClose}>
            <SheetContent side="right" className="w-[80vw] sm:w-[70vw] lg:w-[50vw] xl:w-[40vw] max-w-2xl overflow-y-auto rounded-2xl border border-border/40 bg-background text-foreground shadow-lg">
                <SheetHeader className="bg-background/70 backdrop-blur-md border-b border-border/40">
                    <SheetTitle className="text-xl font-semibold py-0">
                        Edit Lead {lead?.leadId && `- ${lead.leadId}`}
                    </SheetTitle>
                </SheetHeader>

                {loading && (
                    <div className="flex items-center justify-center py-8">
                        <LoadingSpinner message="Loading lead details..." />
                    </div>
                )}

                {lead && !loading && (
                    <div className="py-4 px-6">
                        <section className="rounded-xl border border-border/50 dark:border-border/60 bg-card/30 dark:bg-card/50 p-6 space-y-6 shadow-sm">
                            <div className="space-y-6">
                                {/* Lead ID */}
                                <div>
                                    <Label htmlFor="leadId" className="mb-2">Lead ID</Label>
                                    <Input
                                        id="leadId"
                                        value={formData.leadId}
                                        onChange={(e) => handleInputChange("leadId", e.target.value)}
                                        placeholder="Lead ID"
                                        disabled
                                    />
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Lead ID cannot be changed
                                    </p>
                                </div>

                                {/* Salesperson */}
                                <div>
                                    <Label htmlFor="salesPersonId" className="mb-2">
                                        Salesperson <span className="text-red-500">*</span>
                                    </Label>
                                    <Select
                                        value={formData.salesPersonId}
                                        onValueChange={(value) => handleInputChange("salesPersonId", value)}
                                    >
                                        <SelectTrigger id="salesPersonId" className={`w-full ${fieldErrors.salesPersonId ? "border-red-500 focus:border-red-500" : ""}`}>
                                            <SelectValue placeholder="Select salesperson" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {salesPersons.map((person) => (
                                                <SelectItem key={person._id} value={person._id}>
                                                    {person.name} ({person.email})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {fieldErrors.salesPersonId && (
                                        <p className="text-sm text-red-500 mt-1">{fieldErrors.salesPersonId}</p>
                                    )}
                                </div>

                                {/* Status */}
                                <div>
                                    <Label htmlFor="status" className="mb-2">
                                        Status <span className="text-red-500">*</span>
                                    </Label>
                                    <Select
                                        value={formData.status}
                                        onValueChange={(value) => handleInputChange("status", value)}
                                    >
                                        <SelectTrigger id="status" className="w-full">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="TO DO">TO DO</SelectItem>
                                            <SelectItem value="In Process">In Process</SelectItem>
                                            <SelectItem value="HOLD">HOLD</SelectItem>
                                            <SelectItem value="Visited">Visited</SelectItem>
                                            <SelectItem value="Done">Done</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Due Date */}
                                <div>
                                    <Label htmlFor="dueDate" className="mb-2">
                                        Due Date <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="dueDate"
                                        type="date"
                                        value={formData.dueDate}
                                        onChange={(e) => handleInputChange("dueDate", e.target.value)}
                                        disabled={saving}
                                        className={fieldErrors.dueDate ? "border-red-500 focus:border-red-500" : ""}
                                    />
                                    {fieldErrors.dueDate && (
                                        <p className="text-sm text-red-500 mt-1">{fieldErrors.dueDate}</p>
                                    )}
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                <SheetFooter className="flex flex-row justify-end gap-3 border-t border-border/40 pt-4 sm:flex-row">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        disabled={saving}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        disabled={saving || loading}
                    >
                        {saving ? "Updating..." : "Update Lead"}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}
