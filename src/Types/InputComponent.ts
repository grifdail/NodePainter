import { ConstrainDeclaration } from "../Utils/ui/applyConstraints";

export type InputComponent = ({ onChange, value, disabled }: { onChange: (value: any) => void; value: any, disabled?: boolean, constrains?: ConstrainDeclaration[] }) => any;
