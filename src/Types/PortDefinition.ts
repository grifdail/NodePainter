import { ConstrainDeclaration } from "../Utils/ui/applyConstraints";
import { PortType } from "./PortType";

export type PortDefinition = {
    id: string;
    type: PortType;
    defaultValue: any;
    label?: string;
    constrains?: ConstrainDeclaration[];
    tooltip?: string;
    hidden?: boolean,
    options?: Record<string, any>
    alternateInput?: string
};
