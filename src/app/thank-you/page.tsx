import { db } from "@/lib/db";
import { notFound } from "next/navigation";

interface PageProps {
    searchParams: {
        [key: string]: string | string[] | undefined;
    };
}

const Page = async ({ searchParams }: PageProps) => {
    const { orderId } = searchParams;

    return (
        <div className="flex flex-col items-center justify-center mt-20">
            <div className="bg-white p-10 rounded-xl shadow-md border border-zinc-200 text-center">
                <h1 className="text-4xl font-bold text-green-600 mb-2">Thank you!</h1>
                <p className="text-zinc-700">Your order has been placed successfully.</p>
                {orderId && (
                    <p className="mt-4 text-sm text-zinc-500">
                        Order ID: <span className="font-mono text-zinc-700">{orderId}</span>
                    </p>
                )}
                <p className="mt-8 text-sm text-zinc-500">We have sent a confirmation email to you.</p>
            </div>
        </div>
    );
};

export default Page;
