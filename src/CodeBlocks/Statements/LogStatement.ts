import { CodeBlockStatement } from "../../Types/CodeBlock/CodeBlockStatement";
import { CodeBlockStatementGenerator } from "../../Types/CodeBlock/CodeBlockStatementGenerator";
import { evaluateCodeBlockExpression } from "../../Utils/codeblock/evaluateCodeBlockExpression";
import { toStringCodeBlockExpression } from "../../Utils/codeblock/toStringCodeBlockExpression";

export const LogStatement: CodeBlockStatementGenerator = {
  id: "Debug/Log",
  execute(block, context) {
    const result = evaluateCodeBlockExpression(block.parameters.text, context);
    console.log(result);
  },
  create() {
    const data: CodeBlockStatement = {
      type: LogStatement.id,
      parameters: {
        text: {
          type: "expression",
          targetType: "string",
          expression: null,
          constantValue: "Hello world !",
        },
      },
    };
    return data;
  },
  toString(statement) {
    return `Log ${toStringCodeBlockExpression(statement.parameters.text)}`;
  },
};
