"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Payment } from "@/types/payment"
import { Badge } from "@/components/ui/badge"
import { IndianRupee } from "lucide-react"

export const createPaymentColumns = (): ColumnDef<Payment>[] => [
    {
        accessorKey: "transactionId",
        header: "Transaction ID",
        cell: ({ row }) => (
            <div className="font-mono text-xs max-w-[180px] truncate" title={row.getValue("transactionId")}>
                {row.getValue("transactionId")}
            </div>
        ),
    },
    {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("amount"))
            return (
                <div className="flex items-center gap-1 font-semibold">
                    <IndianRupee className="h-3 w-3" />
                    {amount.toLocaleString()}
                </div>
            )
        },
    },
    {
        accessorKey: "paymentStatus",
        header: "Payment Status",
        cell: ({ row }) => {
            const status = row.getValue("paymentStatus") as string
            return (
                <Badge
                    variant={
                        status === "SUCCESS"
                            ? "default"
                            : status === "PENDING"
                                ? "secondary"
                                : "destructive"
                    }
                >
                    {status}
                </Badge>
            )
        },
    },
    {
        accessorKey: "paymentMethod",
        header: "Payment Method",
        cell: ({ row }) => (
            <Badge variant="outline">{row.getValue("paymentMethod")}</Badge>
        ),
    },
    {
        accessorKey: "paymentType",
        header: "Payment Type",
        cell: ({ row }) => {
            const type = row.getValue("paymentType") as string
            const percentage = row.original.percentage || 0;
            return (
                <div className="capitalize text-sm">
                    {type} {percentage > 0 && `(${percentage}%)`}
                </div>
            )
        },
    },
    {
        accessorKey: "salesPerson",
        header: "Salesperson",
        cell: ({ row }) => {
            const salesPerson = row.getValue("salesPerson") as any
            const person = Array.isArray(salesPerson) ? salesPerson[0] : salesPerson
            return person ? (
                <div>
                    <div className="font-medium text-sm">{person.name}</div>
                    <div className="text-xs text-muted-foreground">{person.phoneNumber}</div>
                </div>
            ) : (
                <span className="text-muted-foreground">-</span>
            )
        },
    },
    {
        accessorKey: "orderStatus",
        header: "Order Status",
        cell: ({ row }) => (
            <Badge variant="secondary" className="capitalize">
                {row.getValue("orderStatus")}
            </Badge>
        ),
    },
    {
        accessorKey: "initiatedAt",
        header: "Initiated At",
        cell: ({ row }) => {
            const date = new Date(row.getValue("initiatedAt"))
            return (
                <div className="text-sm">
                    {date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                    })}
                </div>
            )
        },
    },
]
