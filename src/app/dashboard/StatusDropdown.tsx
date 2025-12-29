"use client";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { OrderStatus } from "@prisma/client";
import { Check, ChevronsUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { changeOrderStatus } from "./actions";
import { useTransition } from "react";
import { toast } from "sonner";

const LABEL_MAP: Record<OrderStatus, string> = {
    awaiting_shipment: "Awaiting Shipment",
    fulfilled: "Fulfilled",
    shipped: "Shipped",
};

const StatusDropdown = ({
    id,
    orderStatus,
}: {
    id: string;
    orderStatus: OrderStatus;
}) => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const handleStatusChange = (newStatus: OrderStatus) => {
        startTransition(async () => {
            try {
                await changeOrderStatus({ id, newStatus });
                router.refresh(); // Refresh page to reflect DB change for sure
                toast.success("Status updated");
            } catch (e) {
                toast.error("Failed to update status");
            }
        });
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    className="w-52 flex justify-between items-center"
                >
                    {LABEL_MAP[orderStatus]}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="p-0">
                {Object.keys(OrderStatus).map((status) => (
                    <DropdownMenuItem
                        key={status}
                        className={cn(
                            "flex text-sm gap-1 items-center p-2.5 cursor-default hover:bg-zinc-100",
                            {
                                "bg-zinc-100": orderStatus === status,
                            }
                        )}
                        onClick={() => handleStatusChange(status as OrderStatus)}
                    >
                        <Check
                            className={cn(
                                "mr-2 h-4 w-4 text-primary",
                                orderStatus === status ? "opacity-100" : "opacity-0"
                            )}
                        />
                        {LABEL_MAP[status as OrderStatus]}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default StatusDropdown;
