import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function MachineDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="space-y-6">
            <Link href="/dashboard/machines">
                <Button variant="ghost" size="sm" className="gap-2">
                    <ArrowLeft className="h-4 w-4" /> Back to Machines
                </Button>
            </Link>

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Machine Config</h1>
                    <p className="text-slate-500 font-mono uppercase">ID: {params.id}</p>
                </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900 border rounded-xl p-12 text-center text-slate-500">
                Machine details and telemetry view coming soon.
            </div>
        </div>
    );
}
