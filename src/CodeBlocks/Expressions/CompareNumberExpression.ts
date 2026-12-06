import { CodeBlockExpressionGenerator } from "../../Types/CodeBlock/CodeBlockExpressionGenerator";
import { CodeBlockStatement } from "../../Types/CodeBlock/CodeBlockStatement";
import { PortType } from "../../Types/PortType";
import { evaluateCodeBlockExpression } from "../../Utils/codeblock/evaluateCodeBlockExpression";
import { toStringCodeBlockExpression } from "../../Utils/codeblock/toStringCodeBlockExpression";
import { FunctionContext } from "../../Utils/graph/execution/createExecutionContext";
import { Comparator, ComparatorOps } from "../../Utils/math/logicUtils";

export const CompareNumberExpression: CodeBlockExpressionGenerator = {
  id: "CompareNumber",
  create: function (type: PortType): CodeBlockStatement {
    return {
      type: CompareNumberExpression.id,
      parameters: {
        A: {
          type: "expression",
          targetType: `number`,
          constantValue: 0,
          expression: null,
        },
        comparator: {
          type: `option`,
          selectedOption: ComparatorOps[0],
          options: ComparatorOps,
        },
        B: {
          type: "expression",
          targetType: `number`,
          constantValue: 0,
          expression: null,
        },
      },
    };
  },
  canEvaluateTo: function (type: PortType): boolean {
    return type === "bool";
  },
  evaluate: function (statement: CodeBlockStatement, state: FunctionContext) {
    const a = evaluateCodeBlockExpression(statement.parameters.A, state) as number;
    const b = evaluateCodeBlockExpression(statement.parameters.B, state) as number;

    const comparator = evaluateCodeBlockExpression(statement.parameters.comparator, state) as string;
    const func = Comparator[comparator];
    if (func !== undefined) {
      return func(a, b) as boolean;
    } else {
      return false;
    }
  },
  toString(statement) {
    return `( ${toStringCodeBlockExpression(statement.parameters.A)} is ${toStringCodeBlockExpression(statement.parameters.comparator)} ${toStringCodeBlockExpression(statement.parameters.B)} )`;
  },
};
