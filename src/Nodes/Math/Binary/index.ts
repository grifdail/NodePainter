import { IconBinary } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { createFunc } from "../../createFunc";
import { createOperation } from "../../createOperation";

export const BinaryOrNode: NodeDefinition = createOperation(
    "Math/Binary/BinaryOr",
    (a, b) => (a | b),
    "Union operation for the binary representation of two integer",
    IconBinary,
    (a, b) => `${a} | ${b}`
);

export const BinaryAndNode: NodeDefinition = createOperation(
    "Math/Binary/BinaryAnd",
    (a, b) => (a & b),
    "Intersection operation for the binary representation of two integer",
    IconBinary,
    (a, b) => `${a} & ${b}`
);

export const BinaryXorNode: NodeDefinition = createOperation(
    "Math/Binary/BinaryXor",
    (a, b) => (a & b),
    "Exclusion operation for the binary representation of two integer",
    IconBinary,
    (a, b) => `${a} ^ ${b}`
);

export const BinaryNotNode: NodeDefinition = createFunc(
    "Math/Binary/BinaryNot",
    (a) => ~a,
    "Negate the binary representation of an integer",
    IconBinary,
    (a) => `~${a}`
);

export const BinaryLeftShiftNode: NodeDefinition = createOperation(
    "Math/Binary/LeftShift",
    (a, b) => (a << b),
    "Move the bit of the binary representation an integer to the left",
    IconBinary,
    (a, b) => `${a} << ${b}`
);

export const BinaryRightShiftNode: NodeDefinition = createOperation(
    "Math/Binary/RightShift",
    (a, b) => (a >> b),
    "Move the bit of the binary representation an integer to the right",
    IconBinary,
    (a, b) => `${a} >> ${b}`
);
export const BinaryZeroRightShiftNode: NodeDefinition = createOperation(
    "Math/Binary/RightShiftZero",
    (a, b) => (a >> b),
    "Move the bit of the binary representation an integer to the right, filling the new space by zero",
    IconBinary,
    (a, b) => `${a} >>> ${b}`
);

export const BinaryNodes = [
    BinaryZeroRightShiftNode,
    BinaryRightShiftNode,
    BinaryLeftShiftNode,
    BinaryOrNode,
    BinaryAndNode,
    BinaryXorNode,
    BinaryNotNode,
]