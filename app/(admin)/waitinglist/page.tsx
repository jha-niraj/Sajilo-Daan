"use client"

import { useEffect, useState } from "react"
import { getAllWaitingListEntries, deleteWaitingListEntry } from "@/actions/waitinglist.action"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Mail, Phone, Calendar, Users } from "lucide-react"
import { toast } from "sonner"

interface WaitingListEntry {
    id: string
    email: string
    role: string
    whatsapp: string | null
    createdAt: Date
}

export default function WaitingListPage() {
    const [entries, setEntries] = useState<WaitingListEntry[]>([])
    const [loading, setLoading] = useState(true)
    const [deletingId, setDeletingId] = useState<string | null>(null)

    useEffect(() => {
        fetchEntries()
    }, [])

    const fetchEntries = async () => {
        try {
            setLoading(true)
            const result = await getAllWaitingListEntries()
            if (result.success) {
                setEntries(result.data)
            } else {
                toast.error(result.error || "Failed to fetch waiting list entries")
            }
        } catch (error) {
            console.error("Error fetching entries:", error)
            toast.error("Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        try {
            setDeletingId(id)
            const result = await deleteWaitingListEntry(id)
            if (result.success) {
                toast.success("Entry deleted successfully")
                setEntries(entries.filter(entry => entry.id !== id))
            } else {
                toast.error(result.error || "Failed to delete entry")
            }
        } catch (error) {
            console.error("Error deleting entry:", error)
            toast.error("Something went wrong")
        } finally {
            setDeletingId(null)
        }
    }

    const getRoleBadgeColor = (role: string) => {
        switch (role) {
            case 'FUNDRAISER':
                return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
            case 'DONOR':
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
            case 'BOTH':
                return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
        }
    }

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    if (loading) {
        return (
            <div className="p-6">
                <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-muted-foreground">Loading waiting list...</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Waiting List</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Manage people who have signed up for the waiting list
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm font-medium">{entries.length} entries</span>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{entries.length}</div>
                        <p className="text-xs text-muted-foreground">
                            People on waiting list
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Fundraisers</CardTitle>
                        <Mail className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {entries.filter(entry => entry.role === 'FUNDRAISER' || entry.role === 'BOTH').length}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Want to create campaigns
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Donors</CardTitle>
                        <Phone className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {entries.filter(entry => entry.role === 'DONOR' || entry.role === 'BOTH').length}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Want to donate
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Entries List */}
            <Card>
                <CardHeader>
                    <CardTitle>All Entries</CardTitle>
                    <CardDescription>
                        View and manage all waiting list entries
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {entries.length === 0 ? (
                        <div className="text-center py-8">
                            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No entries yet</h3>
                            <p className="text-muted-foreground">No one has signed up for the waiting list yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {entries.map((entry) => (
                                <div
                                    key={entry.id}
                                    className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                                <Mail className="h-5 w-5 text-primary" />
                                            </div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                                    {entry.email}
                                                </p>
                                                <Badge className={getRoleBadgeColor(entry.role)}>
                                                    {entry.role}
                                                </Badge>
                                            </div>
                                            {entry.whatsapp && (
                                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                    <Phone className="h-3 w-3" />
                                                    <span>{entry.whatsapp}</span>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                                                <Calendar className="h-3 w-3" />
                                                <span>{formatDate(entry.createdAt)}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleDelete(entry.id)}
                                            disabled={deletingId === entry.id}
                                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900"
                                        >
                                            {deletingId === entry.id ? (
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
                                            ) : (
                                                <Trash2 className="h-4 w-4" />
                                            )}
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
