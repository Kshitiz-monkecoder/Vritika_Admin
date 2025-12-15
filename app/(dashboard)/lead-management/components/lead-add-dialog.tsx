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
import { createLead } from "@/services/lead"
import { getSalespersons } from "@/services/salesperson"
import { CreateLeadRequest } from "@/types/lead"
import { Salesperson } from "@/types/salesperson"
import { useToast } from "@/hooks/use-toast"

interface LeadAddDialogProps {
    open: boolean
    onClose: () => void
    onSuccess?: () => void
}

export function LeadAddDialog({ open, onClose, onSuccess }: LeadAddDialogProps) {
    const { toast } = useToast()
    const [saving, setSaving] = useState(false)
    const [salesPersons, setSalesPersons] = useState<Salesperson[]>([])

    const [formData, setFormData] = useState({
        leadId: "",
        dueDate: "",
        status: "TO DO",
        salesPersonId: ""
    })

    const [fieldErrors, setFieldErrors] = useState({
        dueDate: "",
        salesPersonId: ""
    })

    // Load salespeople when dialog opens
    useEffect(() => {
        if (open) {
            loadSalesPersons()
            // Reset form when dialog opens
            setFormData({
                leadId: "",
                dueDate: "",
                status: "TO DO",
                salesPersonId: ""
            })
            setFieldErrors({
                dueDate: "",
                salesPersonId: ""
            })
        }
    }, [open])

    const loadSalesPersons = async () => {
        try {
            const response = await getSalespersons()
            setSalesPersons(response || [])
        } catch (error) {
            console.error("Error loading salespeople:", error)
            toast({
                title: "Error",
                description: "Failed to load salespeople",
                variant: "destructive"
            })
        }
    }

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
        } else if (new Date(formData.dueDate) < new Date(new Date().setHours(0, 0, 0, 0))) {
            errors.dueDate = "Due date cannot be in the past"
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
        if (!validateForm()) {
            return
        }

        setSaving(true)

        try {
            const leadData: CreateLeadRequest = {
                ...(formData.leadId.trim() && { leadId: formData.leadId.trim() }),
                dueDate: formData.dueDate,
                status: formData.status,
                salesPersonId: formData.salesPersonId
            }

            await createLead(leadData)

            toast({
                title: "Success",
                description: "Lead created successfully",
                variant: "success"
            })

            onSuccess?.()
            onClose()
        } catch (error) {
            console.error("Error creating lead:", error)
            toast({
                title: "Error creating lead",
                description: error instanceof Error ? error.message : 'Unknown error',
                variant: "destructive"
            })
        } finally {
            setSaving(false)
        }
    }

    const resetForm = () => {
        setFormData({
            leadId: "",
            dueDate: "",
            status: "TO DO",
            salesPersonId: ""
        })
        setFieldErrors({
            dueDate: "",
            salesPersonId: ""
        })
    }

    const handleClose = () => {
        if (saving) return
        resetForm()
        onClose()
    }

    return (
        <Sheet open={open} onOpenChange={handleClose}>
            <SheetContent side="right" className="w-[80vw] sm:w-[70vw] lg:w-[50vw] xl:w-[40vw] max-w-2xl overflow-y-auto rounded-2xl border border-border/40 bg-background text-foreground shadow-lg">
                <SheetHeader className="bg-background/70 backdrop-blur-md border-b border-border/40">
                    <SheetTitle className="text-xl font-semibold py-0">Add New Lead</SheetTitle>
                </SheetHeader>

                <div className="py-4 px-6">
                    <section className="rounded-xl border border-border/50 dark:border-border/60 bg-card/30 dark:bg-card/50 p-6 space-y-6 shadow-sm">
                        <div className="space-y-6">
                            {/* Lead ID */}
                            <div>
                                <Label htmlFor="leadId" className="mb-2">Lead ID (Optional)</Label>
                                <Input
                                    id="leadId"
                                    value={formData.leadId}
                                    onChange={(e) => handleInputChange("leadId", e.target.value)}
                                    placeholder="Leave empty for auto-generation"
                                    disabled={saving}
                                />
                                <p className="text-xs text-muted-foreground mt-1">
                                    If left empty, the system will auto-generate a unique Lead ID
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
                                    min={new Date().toISOString().split('T')[0]}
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

                <SheetFooter className="flex flex-row justify-end gap-3 border-t border-border/40 pt-4 sm:flex-row">
                    <Button
                        variant="outline"
                        onClick={handleClose}
                        disabled={saving}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSave}
                        disabled={saving}
                    >
                        {saving ? "Creating..." : "Create Lead"}
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    )
}
