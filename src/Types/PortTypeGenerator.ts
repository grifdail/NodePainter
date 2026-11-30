import { ConstrainDeclaration, Constraints } from "../Utils/ui/applyConstraints";
import { PortDefinition } from "./PortDefinition";
import { PortType } from "./PortType";
import { PortTypeDefinitions } from "./PortTypeDefinitions";

type PortTypeGeneratorFunction = (id: string | [string, string], defaultValue?: any, tooltip?: string | ConstrainDeclaration[], constrains?: ConstrainDeclaration[]) => PortDefinition;
type PortTypeGenerator = {
    [key in PortType]: PortTypeGeneratorFunction;
};

var defaultPort: PortTypeGenerator = Object.fromEntries(
    Object.keys(PortTypeDefinitions).map((portType) => [
        portType,
        (id: string | [string, string], defaultValue?: any, tooltip?: string | ConstrainDeclaration[], constrains?: ConstrainDeclaration[]): PortDefinition => {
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
    CacheId: (hidden = false) => ({ ...defaultPort.number("cache-id", 0, "The first time node is call it will save it result in a cache with this name. After that is will reuse the cache if one already exist instead of generating a new number", [Constraints.Integer()]), hidden }),
    Reset: (hidden = false) => ({ ...defaultPort.bool("reset", 0, "When this is trigger, the node is reset to it's default value", []), hidden }),
    Version: (hidden = false) => ({ ...defaultPort.number("version", 0, "When this value change, the node and it's cache are reset and recomputed", []), hidden }),
    Tick: (hidden = false) => ({ ...defaultPort.number(["version", "tick"], 0, "Increase the simulation everytime this value increase.", []), hidden }),
    DropDown: (id: string, options: Record<string, number>, defaultValue?: number, tooltip?: string) => ({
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
