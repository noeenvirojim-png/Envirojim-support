import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ClientDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="space-y-6">
            <Link href="/dashboard/clients">
                <Button variant="ghost" size="sm" className="gap-2">
                    <ArrowLeft className="h-4 w-4" /> Retour aux Clients
                </Button>
            </Link>

            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Fiche Client</h1>
                <p className="text-slate-500 font-mono uppercase">ID: {params.id}</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 border rounded-xl p-12 text-center text-slate-500">
                L'historique client et les factures seront disponibles ici.
            </div>
        </div>
    );
}
