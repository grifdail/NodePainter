import { forwardRef } from "react";
import { AllEasing, EasingFunctionType } from "./easing";
import { Icon, IconProps } from "@tabler/icons-react";
import { calculateSVGPathForMathFunction } from "../Utils/ui/calculateSVGPathForMathFunction";

const defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
};

export const EasingIcons: { [key in EasingFunctionType]: Icon } = Object.fromEntries(
    Object.entries(AllEasing).map(([key, fn]) => {
        const resolution = 24;
        const values = Array.from({ length: resolution }).map((v: any, i: number) => fn(i / (resolution - 1)));

        const max = Math.max(...values, 1) + 0.05;
        const min = Math.min(...values, 0) - 0.05;

        const path = calculateSVGPathForMathFunction(values, 24, 24, min, max, false);
        return [
            key as EasingFunctionType,
            forwardRef<SVGSVGElement, IconProps>(({ color = "currentColor", size = 24, stroke = 2, className: _, children: _c, ...rest }: IconProps, ref) => {
                return (
                    <svg
                        ref={ref}
                        width={size}
                        height={size}
                        {...defaultAttributes}
                        stroke={color}
                        strokeWidth={stroke}
                        {...rest}>
                        <path d={path.join("\n")}></path>
                    </svg>
                );
            }),
        ];
    })
) as any;

export const EasingIcon = ({ fn, ...rest }: IconProps & { fn: EasingFunctionType }) => {
    const Icon = EasingIcons[fn];
    return <Icon {...rest} />;
};
