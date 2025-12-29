"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const STEPS = [
    {
        name: "Step 1: Add image",
        description: "Choose an image for your case",
        url: "/upload",
    },
    {
        name: "Step 2: Customize design",
        description: "Make the case yours",
        url: "/design",
    },
    {
        name: "Step 3: Summary",
        description: "Review your final design",
        url: "/preview",
    },
];

const Steps = () => {
    const pathname = usePathname();

    return (
        <ol className="rounded-md bg-white lg:flex lg:rounded-none lg:border-l lg:border-r lg:border-gray-200">
            {STEPS.map((step, i) => {
                const isCurrent = pathname.endsWith(step.url);
                const isCompleted = STEPS.slice(i + 1).some((step) =>
                    pathname.endsWith(step.url)
                );
                const imgPath = `/snake-${i + 1}.png`;

                return (
                    <li key={step.name} className="relative overflow-hidden lg:flex-1">
                        <div>
                            <span
                                className={cn(
                                    "absolute left-0 top-0 h-full w-1 bg-zinc-400 lg:bottom-0 lg:top-auto lg:h-1 lg:w-full",
                                    {
                                        "bg-zinc-700": isCurrent,
                                        "bg-green-600": isCompleted,
                                    }
                                )}
                                aria-hidden="true"
                            />

                            <span
                                className={cn(
                                    isCurrent ? "flex items-center px-6 py-4 text-sm font-medium" : "group flex items-center"
                                )}
                            >
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                                    {/* Just simplified circle for now */}
                                    {isCompleted ? (
                                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600">
                                            <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </span>
                                    ) : isCurrent ? (
                                        <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-zinc-700">
                                            <span className="text-zinc-700">{i + 1}</span>
                                        </span>
                                    ) : (
                                        <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-zinc-400">
                                            <span className="text-zinc-400">{i + 1}</span>
                                        </span>
                                    )}
                                </span>

                                <span className="ml-4 h-full mt-0.5 flex min-w-0 flex-col justify-center">
                                    <span
                                        className={cn("text-sm font-semibold text-zinc-700", {
                                            "text-green-600": isCompleted,
                                            "text-zinc-700": isCurrent,
                                        })}
                                    >
                                        {step.name}
                                    </span>
                                    <span className="text-sm text-zinc-500">
                                        {step.description}
                                    </span>
                                </span>
                            </span>

                            {/* Separator for desktop */}
                            {i !== 0 ? (
                                <div className="absolute inset-0 hidden w-3 lg:block">
                                    <svg
                                        className="h-full w-full text-gray-200"
                                        viewBox="0 0 12 82"
                                        fill="none"
                                        preserveAspectRatio="none"
                                    >
                                        <path
                                            d="M0.5 0V31L10.5 41L0.5 51V82"
                                            stroke="currentcolor"
                                            vectorEffect="non-scaling-stroke"
                                        />
                                    </svg>
                                </div>
                            ) : null}
                        </div>
                    </li>
                );
            })}
        </ol>
    );
};

export default Steps;
