"use client";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Rnd } from "react-rnd";
import NextImage from "next/image";
import { useState } from "react";
import { COLORS, FINISHES, MATERIALS, MODELS } from "@/validators/option-validator";
import { Label } from "@/components/ui/label";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"; // Assuming needed or use Select
import { Check, ChevronsUpDown, ArrowRight } from "lucide-react";
import { saveConfig } from "./actions"; // Import server action
import { useRouter } from "next/navigation";
import { toast } from "sonner"; // Using sonner

interface DesignConfiguratorProps {
    configId: string;
    imageUrl: string;
    imageDimensions: { width: number; height: number };
}

const DesignConfigurator = ({
    configId,
    imageUrl,
    imageDimensions,
}: DesignConfiguratorProps) => {
    const router = useRouter();

    const [options, setOptions] = useState<{
        color: (typeof COLORS)[number];
        model: (typeof MODELS.options)[number];
        material: (typeof MATERIALS.options)[number];
        finish: (typeof FINISHES.options)[number];
    }>({
        color: COLORS[0],
        model: MODELS.options[0],
        material: MATERIALS.options[0],
        finish: FINISHES.options[0],
    });

    const [renderedDimension, setRenderedDimension] = useState({
        width: imageDimensions.width / 4,
        height: imageDimensions.height / 4,
    });

    const [renderedPosition, setRenderedPosition] = useState({
        x: 150,
        y: 205,
    });

    // Mock save function using simple logic for now, ideally strictly typed
    const handleSave = async () => {
        try {
            await saveConfig({
                configId,
                color: options.color.value as any,
                finish: options.finish.value as any,
                material: options.material.value as any,
                model: options.model.value as any
            })

            // In a real app we would capture the canvas/crop here.
            // For now, proceed to preview.
            router.push(`/configure/preview?id=${configId}`);
        } catch (err) {
            toast.error("Something went wrong");
        }
    }

    return (
        <div className="relative mt-20 grid grid-cols-1 lg:grid-cols-3 mb-20 pb-20">
            <div className="relative h-[37.5rem] overflow-hidden col-span-2 w-full max-w-4xl flex items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-12 text-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                <div className="relative w-60 bg-opacity-50 pointer-events-none aspect-[896/1831]">
                    <AspectRatio
                        ratio={896 / 1831}
                        className="pointer-events-none relative z-50 aspect-[896/1831] w-full"
                    >
                        <NextImage
                            fill
                            alt="phone image"
                            src="/phone-template.png"
                            className="pointer-events-none z-50 select-none"
                        />
                    </AspectRatio>
                    <div className="absolute z-40 inset-0 left-[3px] top-px right-[3px] bottom-px rounded-[32px] shadow-[0_0_0_99999px_rgba(229,231,235,0.6)]" />
                    <div
                        className={cn(
                            "absolute inset-0 left-[3px] top-px right-[3px] bottom-px rounded-[32px]",
                            `bg-${options.color.tw}` // Dynamic color background
                        )}
                    />
                </div>

                <Rnd
                    default={{
                        x: 150,
                        y: 205,
                        height: imageDimensions.height / 4,
                        width: imageDimensions.width / 4,
                    }}
                    onResizeStop={(_, __, ref, ___, { x, y }) => {
                        setRenderedDimension({
                            // strip 'px'
                            height: parseInt(ref.style.height.slice(0, -2)),
                            width: parseInt(ref.style.width.slice(0, -2)),
                        })
                        setRenderedPosition({ x, y })
                    }}
                    onDragStop={(_, data) => {
                        const { x, y } = data
                        setRenderedPosition({ x, y })
                    }}
                    className="absolute z-20 border-[3px] border-primary"
                    lockAspectRatio
                    resizeHandleComponent={{
                        bottomRight: <div className="w-5 h-5 bg-white rounded-full shadow border border-zinc-200" />,
                        topRight: <div className="w-5 h-5 bg-white rounded-full shadow border border-zinc-200" />,
                        topLeft: <div className="w-5 h-5 bg-white rounded-full shadow border border-zinc-200" />,
                        bottomLeft: <div className="w-5 h-5 bg-white rounded-full shadow border border-zinc-200" />,
                    }}
                >
                    <div className="relative w-full h-full">
                        <NextImage
                            fill
                            src={imageUrl}
                            alt="your image"
                            className="pointer-events-none"
                        />
                    </div>
                </Rnd>
            </div>

            <div className="h-[37.5rem] w-full col-span-full lg:col-span-1 flex flex-col bg-white">
                <ScrollArea className="relative flex-1 overflow-auto">
                    <div aria-hidden="true" className="absolute z-10 inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                    <div className="px-8 pb-12 pt-8">
                        <h2 className="tracking-tight font-bold text-3xl">Customize your case</h2>

                        <div className="w-full h-px bg-zinc-200 my-6" />

                        <div className="relative mt-4 h-full flex flex-col justify-between">
                            <div className="flex flex-col gap-6">
                                {/* Color Selection */}
                                <div className="relative flex flex-col gap-3 w-full">
                                    <Label>Color: {options.color.label}</Label>
                                    <div className="flex items-center space-x-3">
                                        {COLORS.map((color) => (
                                            <div key={color.value}
                                                onClick={() => setOptions((prev) => ({ ...prev, color }))}
                                                className={cn("relative -m-0.5 flex cursor-pointer items-center justify-center rounded-full p-0.5 active:ring-0 focus:ring-0 active:outline-none focus:outline-none border-2 border-transparent", {
                                                    [`border-${color.tw}`]: options.color.value === color.value
                                                })}>
                                                <span className={cn(`bg-${color.tw}`, "h-8 w-8 rounded-full border border-black border-opacity-10")} />
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Model Selection */}
                                <div className="relative flex flex-col gap-3 w-full">
                                    <Label>Model</Label>
                                    <div className="w-full">
                                        {/* Simplified Dropdown for now */}
                                        <select
                                            className="w-full p-2 border rounded-md bg-white border-zinc-200"
                                            value={options.model.value}
                                            onChange={(e) => {
                                                const model = MODELS.options.find(m => m.value === e.target.value)
                                                if (model) setOptions(prev => ({ ...prev, model }))
                                            }}
                                        >
                                            {MODELS.options.map((model) => (
                                                <option key={model.value} value={model.value}>{model.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Material & Finish can be added similarly */}
                            </div>
                        </div>
                    </div>
                </ScrollArea>

                <div className="w-full px-8 h-16 bg-white">
                    <div className="h-px w-full bg-zinc-200" />
                    <div className="w-full h-full flex justify-end items-center">
                        <div className="w-full flex gap-6 items-center">
                            <p className="font-medium whitespace-nowrap">
                                {/* Calculated Price */}
                                $24.00
                            </p>
                            <Button onClick={handleSave} size="sm" className="w-full">
                                Continue
                                <ArrowRight className="h-4 w-4 ml-1.5 inline" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DesignConfigurator;
