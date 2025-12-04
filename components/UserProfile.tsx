"use client"

import { useEffect, useState } from "react"
import { getAdminProfile } from "@/services/admin"
import { AdminProfile } from "@/types/admin"
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { IconWallet, IconCoin, IconUser, IconMail, IconPhone, IconMapPin, IconBuilding, IconCreditCard, IconFileText } from "@tabler/icons-react"

interface UserProfileProps {
    open: boolean
    onClose: () => void
}

export function UserProfile({ open, onClose }: UserProfileProps) {
    const [profile, setProfile] = useState<AdminProfile | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (open) {
            loadProfile()
        }
    }, [open])

    const loadProfile = async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await getAdminProfile()
            setProfile(response.data)
        } catch (err) {
            console.error("Error loading profile:", err)
            setError(err instanceof Error ? err.message : "Failed to load profile")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Sheet open={open} onOpenChange={onClose}>
            <SheetContent className="overflow-y-auto w-full sm:max-w-xl">
                <SheetHeader>
                    <SheetTitle>Profile Details</SheetTitle>
                </SheetHeader>

                {loading && (
                    <div className="space-y-4 mt-6">
                        <Skeleton className="h-24 w-24 rounded-full mx-auto" />
                        <Skeleton className="h-4 w-3/4 mx-auto" />
                        <Skeleton className="h-4 w-1/2 mx-auto" />
                        <Skeleton className="h-32 w-full" />
                    </div>
                )}

                {error && (
                    <div className="mt-6 p-4 bg-destructive/10 text-destructive rounded-lg">
                        {error}
                    </div>
                )}

                {!loading && !error && profile && (
                    <div className="mt-6 space-y-6 px-4">
                        {/* Profile Header */}
                        <div className="flex flex-col items-center text-center space-y-3">
                            <Avatar className="h-24 w-24">
                                <AvatarImage src={profile.image} alt={profile.name} />
                                <AvatarFallback className="text-2xl">
                                    {profile.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="text-xl font-semibold">{profile.name}</h3>
                                <p className="text-sm text-muted-foreground">{profile.email}</p>
                                <div className="flex gap-2 mt-2 justify-center">
                                    <Badge variant="outline">{profile.userType}</Badge>
                                    <Badge variant="secondary">{profile.adminType}</Badge>
                                    <Badge variant="default">Code: {profile.code}</Badge>
                                </div>
                            </div>
                        </div>

                        <Separator />

                        {/* Wallet Information */}
                        <div className="space-y-3">
                            <h4 className="font-semibold text-sm text-muted-foreground uppercase">Wallet</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex items-center gap-3 p-3 bg-accent/50 rounded-lg">
                                    <IconWallet className="h-5 w-5 text-primary" />
                                    <div>
                                        <p className="text-xs text-muted-foreground">Wallet</p>
                                        <p className="font-semibold">₹{profile.wallet.toLocaleString()}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 bg-accent/50 rounded-lg">
                                    <IconCoin className="h-5 w-5 text-primary" />
                                    <div>
                                        <p className="text-xs text-muted-foreground">Holding</p>
                                        <p className="font-semibold">₹{profile.holdingWallet.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Separator />

                        {/* Contact Information */}
                        <div className="space-y-3">
                            <h4 className="font-semibold text-sm text-muted-foreground uppercase">Contact Information</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="flex items-center gap-2 p-2 bg-accent/30 rounded-lg">
                                    <IconPhone className="h-4 w-4 text-primary" />
                                    <div>
                                        <p className="text-xs text-muted-foreground">Phone</p>
                                        <p className="text-sm font-medium">{profile.phone}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 p-2 bg-accent/30 rounded-lg">
                                    <IconMail className="h-4 w-4 text-primary" />
                                    <div>
                                        <p className="text-xs text-muted-foreground">Email</p>
                                        <p className="text-sm font-medium truncate">{profile.email}</p>
                                    </div>
                                </div>
                                {profile.address && (
                                    <div className="flex items-start gap-2 p-2 bg-accent/30 rounded-lg col-span-2">
                                        <IconMapPin className="h-4 w-4 text-primary mt-1" />
                                        <div>
                                            <p className="text-xs text-muted-foreground">Address</p>
                                            <p className="text-sm font-medium">{profile.address}</p>
                                        </div>
                                    </div>
                                )}
                                {profile.contactPersonName && (
                                    <div className="flex items-center gap-2 p-2 bg-accent/30 rounded-lg col-span-2">
                                        <IconUser className="h-4 w-4 text-primary" />
                                        <div>
                                            <p className="text-xs text-muted-foreground">Contact Person</p>
                                            <p className="text-sm font-medium">{profile.contactPersonName}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <Separator />

                        {/* Business Information */}
                        {profile.gstNo && (
                            <>
                                <div className="space-y-3">
                                    <h4 className="font-semibold text-sm text-muted-foreground uppercase">Business Information</h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="flex items-center gap-2 p-2 bg-accent/30 rounded-lg col-span-2">
                                            <IconBuilding className="h-4 w-4 text-primary" />
                                            <div>
                                                <p className="text-xs text-muted-foreground">GST Number</p>
                                                <p className="text-sm font-medium">{profile.gstNo}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <Separator />
                            </>
                        )}

                        {/* Identity Documents */}
                        {(profile.aadharCardNo || profile.panCardNo) && (
                            <>
                                <div className="space-y-3">
                                    <h4 className="font-semibold text-sm text-muted-foreground uppercase">Identity Documents</h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        {profile.aadharCardNo && (
                                            <div className="p-3 bg-accent/50 rounded-lg">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <IconCreditCard className="h-4 w-4 text-primary" />
                                                    <div>
                                                        <p className="text-xs text-muted-foreground">Aadhar Card</p>
                                                        <p className="text-sm font-medium">{profile.aadharCardNo}</p>
                                                    </div>
                                                </div>
                                                {profile.aadharCardImage && profile.aadharCardImage.length > 0 && (
                                                    <div className="flex flex-col gap-1 mt-2">
                                                        {profile.aadharCardImage.map((img, idx) => (
                                                            <a
                                                                key={idx}
                                                                href={img}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-xs text-primary hover:underline"
                                                            >
                                                                View Image {idx + 1}
                                                            </a>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                        {profile.panCardNo && (
                                            <div className="p-3 bg-accent/50 rounded-lg">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <IconFileText className="h-4 w-4 text-primary" />
                                                    <div>
                                                        <p className="text-xs text-muted-foreground">PAN Card</p>
                                                        <p className="text-sm font-medium">{profile.panCardNo}</p>
                                                    </div>
                                                </div>
                                                {profile.panCardImage && profile.panCardImage.length > 0 && (
                                                    <div className="flex flex-col gap-1 mt-2">
                                                        {profile.panCardImage.map((img, idx) => (
                                                            <a
                                                                key={idx}
                                                                href={img}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-xs text-primary hover:underline"
                                                            >
                                                                View Image {idx + 1}
                                                            </a>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <Separator />
                            </>
                        )}

                        {/* Bank Details */}
                        {(profile.bankAccountNo || profile.ifscCode) && (
                            <>
                                <div className="space-y-3">
                                    <h4 className="font-semibold text-sm text-muted-foreground uppercase">Bank Details</h4>
                                    <div className="grid grid-cols-2 gap-3">
                                        {profile.bankHolderName && (
                                            <div className="flex items-center gap-2 p-2 bg-accent/30 rounded-lg col-span-2">
                                                <IconUser className="h-4 w-4 text-primary" />
                                                <div>
                                                    <p className="text-xs text-muted-foreground">Account Holder</p>
                                                    <p className="text-sm font-medium">{profile.bankHolderName}</p>
                                                </div>
                                            </div>
                                        )}
                                        {profile.bankAccountNo && (
                                            <div className="flex items-center gap-2 p-2 bg-accent/30 rounded-lg">
                                                <IconCreditCard className="h-4 w-4 text-primary" />
                                                <div>
                                                    <p className="text-xs text-muted-foreground">Account Number</p>
                                                    <p className="text-sm font-medium">{profile.bankAccountNo}</p>
                                                </div>
                                            </div>
                                        )}
                                        {profile.ifscCode && (
                                            <div className="flex items-center gap-2 p-2 bg-accent/30 rounded-lg">
                                                <IconBuilding className="h-4 w-4 text-primary" />
                                                <div>
                                                    <p className="text-xs text-muted-foreground">IFSC Code</p>
                                                    <p className="text-sm font-medium">{profile.ifscCode}</p>
                                                </div>
                                            </div>
                                        )}
                                        {profile.passbookImage && (
                                            <div className="flex items-center gap-2 p-2 bg-accent/30 rounded-lg col-span-2">
                                                <a
                                                    href={profile.passbookImage}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs text-primary hover:underline"
                                                >
                                                    View Passbook Image
                                                </a>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <Separator />
                            </>
                        )}

                        {/* Additional Info */}
                        <div className="space-y-3">
                            <h4 className="font-semibold text-sm text-muted-foreground uppercase">Additional Information</h4>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-2 bg-accent/30 rounded-lg">
                                    <p className="text-xs text-muted-foreground">Level</p>
                                    <p className="text-sm font-medium">{profile.level}</p>
                                </div>
                                <div className="p-2 bg-accent/30 rounded-lg">
                                    <p className="text-xs text-muted-foreground">Created</p>
                                    <p className="text-sm font-medium">{new Date(profile.createdAt || '').toLocaleDateString()}</p>
                                </div>
                                <div className="p-2 bg-accent/30 rounded-lg col-span-2">
                                    <p className="text-xs text-muted-foreground">Last Updated</p>
                                    <p className="text-sm font-medium">{new Date(profile.updatedAt || '').toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    )
}