"use client"

import { useState, useEffect } from "react"
import { createPaymentColumns } from "./components/columns"
import { DataTable } from "@/components/data-table"
import { getPaymentsPaginated, getPaymentStatistics } from "@/services/payment"
import { Payment, PaymentStatistics } from "@/types/payment"
import { PaymentDetailSheet } from "./components/payment-detail-sheet"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, TrendingUp, CheckCircle, IndianRupee } from "lucide-react"

export default function PaymentManagementPage() {
    const { toast } = useToast()
    const [payments, setPayments] = useState<Payment[]>([])
    const [statistics, setStatistics] = useState<PaymentStatistics | null>(null)
    const [loading, setLoading] = useState(true)
    const [statsLoading, setStatsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null)

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [totalCount, setTotalCount] = useState(0)

    const loadPayments = async (page: number = currentPage, limit: number = pageSize) => {
        try {
            setLoading(true)
            const response = await getPaymentsPaginated({ page, limit })
            setPayments(response.data?.data || [])
            setTotalCount(response.data?.totalData || 0)
            setError(null)
        } catch (err: unknown) {
            console.error("Error loading payments:", err)
            const errorMessage = err instanceof Error ? err.message : "Unable to load payment data"
            setError(errorMessage)
            toast({
                title: "Failed to Load Payments",
                description: errorMessage,
                variant: "destructive",
            })
        } finally {
            setLoading(false)
        }
    }

    const loadStatistics = async () => {
        try {
            setStatsLoading(true)
            const response = await getPaymentStatistics()
            setStatistics(response.data)
        } catch (err: unknown) {
            console.error("Error loading statistics:", err)
        } finally {
            setStatsLoading(false)
        }
    }

    useEffect(() => {
        loadPayments()
        loadStatistics()
    }, [])

    const handlePageChange = (page: number, newPageSize: number) => {
        setCurrentPage(page)
        if (newPageSize !== pageSize) {
            setPageSize(newPageSize)
            loadPayments(1, newPageSize)
        } else {
            loadPayments(page, newPageSize)
        }
    }

    const handleRowClick = (payment: Payment) => {
        setSelectedPaymentId(payment._id)
    }

    const handleCloseSheet = () => {
        setSelectedPaymentId(null)
    }

    const columns = createPaymentColumns()

    if (error) {
        return (
            <div className="container mx-auto py-6">
                <Card className="border-destructive">
                    <CardHeader>
                        <CardTitle className="text-destructive">Error Loading Payments</CardTitle>
                        <CardDescription>{error}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <button
                            onClick={() => loadPayments()}
                            className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90"
                        >
                            Retry
                        </button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="space-y-6 px-4 pt-2">
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Transactions</CardTitle>
                        <div className="p-2 bg-blue-500/10 rounded-lg">
                            <CreditCard className="h-5 w-5 text-blue-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        {statsLoading ? (
                            <div className="h-8 w-20 bg-muted animate-pulse rounded" />
                        ) : (
                            <div className="text-3xl font-bold text-blue-600">
                                {statistics?.total.totalTransactions || 0}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Amount</CardTitle>
                        <div className="p-2 bg-purple-500/10 rounded-lg">
                            <IndianRupee className="h-5 w-5 text-purple-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        {statsLoading ? (
                            <div className="h-8 w-32 bg-muted animate-pulse rounded" />
                        ) : (
                            <div className="text-3xl font-bold text-purple-600 flex items-center gap-1">
                                <IndianRupee className="h-6 w-6" />
                                {(statistics?.total.totalAmount || 0).toLocaleString()}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Successful Payments</CardTitle>
                        <div className="p-2 bg-green-500/10 rounded-lg">
                            <CheckCircle className="h-5 w-5 text-green-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        {statsLoading ? (
                            <div className="h-8 w-20 bg-muted animate-pulse rounded" />
                        ) : (
                            <>
                                <div className="text-3xl font-bold text-green-600">
                                    {statistics?.successful.count || 0}
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>

                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Success Rate</CardTitle>
                        <div className="p-2 bg-amber-500/10 rounded-lg">
                            <TrendingUp className="h-5 w-5 text-amber-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        {statsLoading ? (
                            <div className="h-8 w-16 bg-muted animate-pulse rounded" />
                        ) : (
                            <div className="text-3xl font-bold text-amber-600">
                                {statistics?.total.totalTransactions
                                    ? ((statistics.successful.count / statistics.total.totalTransactions) * 100).toFixed(1)
                                    : 0}%
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Payment Status Breakdown */}
            {!statsLoading && statistics && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {statistics.paymentStatusBreakdown.map((status) => {
                        const statusColors = {
                            SUCCESS: { border: 'border-green-500/20', text: 'text-green-600' },
                            PENDING: { border: 'border-yellow-500/20', text: 'text-yellow-600' },
                            FAILED: { border: 'border-red-500/20', text: 'text-red-600' },
                        }
                        const colors = statusColors[status._id as keyof typeof statusColors] || statusColors.PENDING

                        return (
                            <Card key={status._id} className={`border ${colors.border} shadow-sm hover:shadow-md transition-shadow`}>
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-sm font-bold capitalize">
                                        {status._id} Payments
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2">
                                        <div className={`text-2xl font-bold ${colors.text}`}>
                                            {status.count} <span className="text-sm font-normal text-muted-foreground">transactions</span>
                                        </div>
                                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                                            <IndianRupee className="h-3.5 w-3.5" />
                                            {status.amount.toLocaleString()}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}

            {/* Payments Table */}
            <Card>
                <CardContent>
                    <DataTable
                        columns={columns}
                        data={payments}
                        loading={loading}
                        paginationMode="server"
                        totalCount={totalCount}
                        currentPage={currentPage}
                        pageSize={pageSize}
                        onPageChange={handlePageChange}
                        onRowClick={handleRowClick}
                        searchKey="transactionId"
                        searchPlaceholder="Search by transaction ID..."
                    />
                </CardContent>
            </Card>

            {/* Payment Detail Sheet */}
            <PaymentDetailSheet
                paymentId={selectedPaymentId}
                isOpen={!!selectedPaymentId}
                onClose={handleCloseSheet}
            />
        </div>
    )
}
