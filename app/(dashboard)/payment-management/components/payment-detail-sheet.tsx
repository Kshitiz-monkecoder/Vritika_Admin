"use client"

import { useEffect, useState } from "react"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Payment } from "@/types/payment"
import { getPaymentById } from "@/services/payment"
import { useToast } from "@/hooks/use-toast"
import { Skeleton } from "@/components/ui/skeleton"
import { CreditCard, Phone, User, IndianRupee, X, ExternalLink } from "lucide-react"

interface PaymentDetailSheetProps {
    paymentId: string | null
    isOpen: boolean
    onClose: () => void
}

export function PaymentDetailSheet({ paymentId, isOpen, onClose }: PaymentDetailSheetProps) {
    const { toast } = useToast()
    const [payment, setPayment] = useState<Payment | null>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (paymentId && isOpen) {
            fetchPaymentDetails(paymentId)
        }
    }, [paymentId, isOpen])

    const fetchPaymentDetails = async (id: string) => {
        try {
            setLoading(true)
            const response = await getPaymentById(id)
            if (response.status && response.data) {
                setPayment(response.data)
            } else {
                throw new Error("Failed to fetch payment details")
            }
        } catch (err: unknown) {
            console.error("Error fetching payment details:", err)
            const errorMessage = err instanceof Error ? err.message : "Unable to fetch payment details"
            toast({
                title: "Error",
                description: errorMessage,
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
    }

    const getSalesPerson = () => {
        if (!payment?.salesPerson) return null
        return Array.isArray(payment.salesPerson) ? payment.salesPerson[0] : payment.salesPerson
    }

    return (
        <Sheet open={isOpen} onOpenChange={onClose}>
            <SheetContent className="w-[700px] sm:w-[900px] overflow-y-auto">
                <SheetHeader className="pb-6 border-b">
                    <SheetTitle className="text-xl">Payment Transaction Details</SheetTitle>
                </SheetHeader>

                {loading ? (
                    <div className="space-y-6 mt-8">
                        <div className="space-y-3">
                            <Skeleton className="h-6 w-1/3" />
                            <Skeleton className="h-32 w-full" />
                        </div>
                        <div className="space-y-3">
                            <Skeleton className="h-6 w-1/4" />
                            <Skeleton className="h-40 w-full" />
                        </div>
                    </div>
                ) : payment ? (
                    <div className="space-y-6 mt-8 px-5">
                        {/* Payment Overview */}
                        <Card>
                            <CardHeader className="pb-4">
                                <CardTitle className="flex items-center gap-3 text-lg">
                                    <div className="p-2 bg-primary/10 rounded-lg">
                                        <CreditCard className="h-5 w-5 text-primary" />
                                    </div>
                                    Payment Overview
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-muted-foreground">Transaction ID</p>
                                        <p className="font-mono text-xs bg-muted px-2 py-1 rounded inline-block break-all">
                                            {payment.transactionId}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-muted-foreground">Merchant Transaction ID</p>
                                        <p className="font-mono text-xs bg-muted px-2 py-1 rounded inline-block break-all">
                                            {payment.merchantTransactionId}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-muted-foreground">Amount</p>
                                        <p className="text-2xl font-bold flex items-center gap-1">
                                            <IndianRupee className="h-5 w-5" />
                                            {payment.amount.toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-muted-foreground">Currency</p>
                                        <p className="font-mono text-sm">{payment.currency}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-muted-foreground">Payment Status</p>
                                        <Badge
                                            variant={
                                                payment.paymentStatus === "SUCCESS"
                                                    ? "default"
                                                    : payment.paymentStatus === "PENDING"
                                                        ? "secondary"
                                                        : "destructive"
                                            }
                                            className="text-sm"
                                        >
                                            {payment.paymentStatus}
                                        </Badge>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-muted-foreground">Payment Method</p>
                                        <Badge variant="outline" className="text-sm">
                                            {payment.paymentMethod}
                                        </Badge>
                                    </div>
                                    {payment.paymentType && (
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Payment Type</p>
                                            <p className="text-sm capitalize">
                                                {payment.paymentType} {payment.percentage || 0 > 0 && `(${payment.percentage}%)`}
                                            </p>
                                        </div>
                                    )}
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-muted-foreground">Order Status</p>
                                        <Badge variant="secondary" className="capitalize">
                                            {payment.orderStatus}
                                        </Badge>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium text-muted-foreground">Initiated At</p>
                                        <p className="text-sm">{formatDate(payment.initiatedAt)}</p>
                                    </div>
                                    {payment.phoneNumber && (
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Phone Number</p>
                                            <div className="flex items-center gap-2">
                                                <Phone className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm">{payment.phoneNumber}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Salesperson Information */}
                        {getSalesPerson() && (
                            <Card>
                                <CardHeader className="pb-4">
                                    <CardTitle className="flex items-center gap-3 text-lg">
                                        <div className="p-2 bg-blue-500/10 rounded-lg">
                                            <User className="h-5 w-5 text-blue-600" />
                                        </div>
                                        Salesperson Information
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Name</p>
                                            <p className="font-semibold">{getSalesPerson()?.name}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Email</p>
                                            <p className="text-sm">{getSalesPerson()?.email}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Phone Number</p>
                                            <div className="flex items-center gap-2">
                                                <Phone className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm">{getSalesPerson()?.phoneNumber}</span>
                                            </div>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Level</p>
                                            <Badge variant="outline">Level {getSalesPerson()?.level}</Badge>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Address</p>
                                            <p className="text-sm">{getSalesPerson()?.address}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Verified</p>
                                            <Badge variant={getSalesPerson()?.verify ? "default" : "secondary"}>
                                                {getSalesPerson()?.verify ? "Verified" : "Not Verified"}
                                            </Badge>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* PhonePe Response */}
                        {payment.phonePeResponse && (
                            <Card>
                                <CardHeader className="pb-4">
                                    <CardTitle className="flex items-center gap-3 text-lg">
                                        <div className="p-2 bg-purple-500/10 rounded-lg">
                                            <CreditCard className="h-5 w-5 text-purple-600" />
                                        </div>
                                        PhonePe Gateway Response
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Response Code</p>
                                            <p className="font-mono text-sm bg-muted px-2 py-1 rounded inline-block">
                                                {payment.phonePeResponse.responseCode}
                                            </p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">Response Message</p>
                                            <p className="text-sm">{payment.phonePeResponse.responseMessage}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* IDs Reference */}
                        <Card>
                            <CardHeader className="pb-4">
                                <CardTitle className="text-lg">Reference IDs</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <p className="text-xs font-medium text-muted-foreground">Payment ID</p>
                                        <p className="font-mono text-xs bg-muted px-2 py-1 rounded break-all">
                                            {payment._id}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-medium text-muted-foreground">Order ID</p>
                                        <p className="font-mono text-xs bg-muted px-2 py-1 rounded break-all">
                                            {payment.orderId}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-medium text-muted-foreground">Customer ID</p>
                                        <p className="font-mono text-xs bg-muted px-2 py-1 rounded break-all">
                                            {payment.customerId}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-medium text-muted-foreground">Salesperson ID</p>
                                        <p className="font-mono text-xs bg-muted px-2 py-1 rounded break-all">
                                            {payment.salesPersonId}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Close Button */}
                        <div className="flex justify-end pt-6 pb-4 border-t mt-6">
                            <Button onClick={onClose} variant="outline" className="flex items-center gap-2">
                                <X className="h-4 w-4" />
                                Close
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <p className="text-muted-foreground">Payment not found</p>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    )
}
