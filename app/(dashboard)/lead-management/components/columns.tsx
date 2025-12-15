"use client"

import { ColumnDef } from "@tanstack/react-table"
import { IconDotsVertical, IconEdit, IconTrash } from "@tabler/icons-react"

import { Lead } from "@/types/lead"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface LeadColumnsProps {
    onEdit?: (lead: Lead) => void
    onDelete?: (lead: Lead) => void
}

export const createLeadColumns = ({ onEdit, onDelete }: LeadColumnsProps = {}): ColumnDef<Lead>[] => [
    {
        accessorKey: "leadId",
        header: "Lead ID",
        cell: ({ row }) => (
            <div className="font-medium">{row.getValue("leadId")}</div>
        ),
    },
    {
        accessorKey: "salesPersonDetails",
        header: "Salesperson",
        cell: ({ row }) => {
            const salesPerson = row.getValue("salesPersonDetails") as Lead["salesPersonDetails"]
            return (
                <div>
                    <div className="font-medium">{salesPerson?.name || "N/A"}</div>
                    <div className="text-sm text-muted-foreground">{salesPerson?.email || ""}</div>
                </div>
            )
        },
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.getValue("status") as string
            let variant: "default" | "secondary" | "destructive" | "outline" = "default"
            
            switch (status) {
                case "TO DO":
                    variant = "secondary"
                    break
                case "In Process":
                    variant = "default"
                    break
                case "HOLD":
                    variant = "destructive"
                    break
                case "Visited":
                    variant = "outline"
                    break
                case "Done":
                    variant = "outline"
                    break
            }
            
            return (
                <Badge variant={variant}>
                    {status}
                </Badge>
            )
        },
    },
    {
        accessorKey: "dueDate",
        header: "Due Date",
        cell: ({ row }) => {
            const dueDate = row.getValue("dueDate") as string
            const isPastDue = new Date(dueDate) < new Date() && row.getValue("status") !== "Completed"
            return (
                <div className={`text-sm ${isPastDue ? 'text-red-600 font-medium' : ''}`}>
                    {new Date(dueDate).toLocaleDateString()}
                </div>
            )
        },
    },
    {
        accessorKey: "createdAt",
        header: "Created At",
        cell: ({ row }) => {
            const createdAt = row.getValue("createdAt") as string
            return (
                <div className="text-sm">
                    {new Date(createdAt).toLocaleDateString()}
                </div>
            )
        },
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const lead = row.original

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <IconDotsVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {onEdit && (
                            <DropdownMenuItem
                                onClick={(e) => {
                                    e.stopPropagation()
                                    onEdit(lead)
                                }}
                            >
                                <IconEdit className="mr-2 h-4 w-4" />
                                Edit
                            </DropdownMenuItem>
                        )}
                        {onEdit && onDelete && <DropdownMenuSeparator />}
                        {onDelete && (
                            <DropdownMenuItem
                                onClick={(e) => {
                                    e.stopPropagation()
                                    onDelete(lead)
                                }}
                                className="text-red-600"
                            >
                                <IconTrash className="mr-2 h-4 w-4" />
                                Delete
                            </DropdownMenuItem>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
]
