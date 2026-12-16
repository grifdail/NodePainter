import { ConstrainDeclaration, Constraints } from "../Utils/ui/applyConstraints";
import { CacheIdData } from "./CacheIdData";
import { PortDefinition } from "./PortDefinition";
import { PortType } from "./PortType";
import { PortTypeDefinitions } from "./PortTypeDefinitions";

type PortTypeGeneratorFunction = (id?: string | [string, string], defaultValue?: any, tooltip?: string | ConstrainDeclaration[], constrains?: ConstrainDeclaration[]) => PortDefinition;
type PortTypeGenerator = {
    [key in PortType]: PortTypeGeneratorFunction;
};

const defaultPort: PortTypeGenerator = Object.fromEntries(
    Object.keys(PortTypeDefinitions).map((portType) => [
        portType,
        (id?: string | [string, string], defaultValue?: any, tooltip?: string | ConstrainDeclaration[], constrains?: ConstrainDeclaration[]): PortDefinition => {
            id ||= portType;
            const label = typeof id === "string" ? undefined : id[1];
            const trueId = typeof id === "string" ? id : id[0];
            const trueTooltip = typeof tooltip === "string" ? tooltip : undefined;
            const trueConstrain = Array.isArray(tooltip) ? (tooltip as ConstrainDeclaration[]) : constrains;
            return {
                type: portType as PortType,
                id: trueId,
                label,
                tooltip: trueTooltip,
                constrains: trueConstrain,
                defaultValue: defaultValue === undefined ? PortTypeDefinitions[portType as PortType].createDefaultValue() : defaultValue,
            };
        },
    ])
) as PortTypeGenerator;

const PortPlusUtils = {
    ...defaultPort,
    cacheId: (raw: CacheIdData = "AUTO") => (defaultPort["cache-id"]("cache-id", raw, "The first time node is call it will save it result in a cache with this name. After that is will reuse the cache if one already exist instead of generating a new number", [Constraints.Integer()])),
    reset: () => (defaultPort.bool("reset", 0, "When this is trigger, the node is reset to it's default value", [])),
    version: () => (defaultPort.number("version", 0, "When this value change, the node and it's cache are reset and recomputed", [])),
    tick: () => (defaultPort.number(["version", "tick"], 0, "Increase the simulation everytime this value increase.", [])),
    slider: (id: string, defaultValue?: number, min: number = 0, max: number = 1, tooltip?: string) => ({
        ...defaultPort.number(id, defaultValue, tooltip, [Constraints.Clamp(min, max)]),
        alternateInput: "slider"
    }),
    randomNumber: (id: string | [string, string] = "seed", defaultValue: number = 0, tooltip?: string) => ({
        ...defaultPort.number(id, defaultValue, tooltip),
        alternateInput: "random"
    }),
    dropdown: (id: string, options: Record<string, number>, defaultValue?: number, tooltip?: string) => ({
        ...defaultPort.number(id, defaultValue === undefined ? Object.values(options)[0] : defaultValue, tooltip), options
    }),
}
type PortPlusUtilsType = typeof PortPlusUtils

const HiddenPort: PortPlusUtilsType = Object.fromEntries(
    Object.keys(PortPlusUtils).map((portType) => [
        portType,
        (...args: any): PortDefinition => {
            const p = (Port[portType as PortType] as any)(...args)
            p.hidden = true;
            return p;
        },
    ])
) as PortPlusUtilsType;

export const Port = {
    ...PortPlusUtils,
    Hidden: HiddenPort,

};
