import { Euler, Quaternion as TQuaternion } from "three";
import { Vector3 } from "../../../Types/vectorDataType";
import { VectorInput } from "./VectorInput";

export function QuaternionInput({ onChange, value, disabled }: { onChange: (value: any) => void; value: any, disabled?: boolean }) {
    const q = new TQuaternion(...value);
    const euler = new Euler().setFromQuaternion(q);
    const eulerVec = [euler.x, euler.y, euler.z];

    const onInputChange = (newValue: Vector3) => {
        const newQ = new TQuaternion().setFromEuler(new Euler(...newValue));
        onChange([newQ.x, newQ.y, newQ.z, newQ.w]);
    };

    return (
        <VectorInput
            value={eulerVec as Vector3}
            disabled={disabled}
            onChange={onInputChange}></VectorInput>
    );
}
