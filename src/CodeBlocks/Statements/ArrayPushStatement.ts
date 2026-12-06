import { CodeBlockStatement } from "../../Types/CodeBlock/CodeBlockStatement";
import { CodeBlockStatementGenerator } from "../../Types/CodeBlock/CodeBlockStatementGenerator";
import { PortType } from "../../Types/PortType";
import { PortTypeDefinitions, portTypesWithTags } from "../../Types/PortTypeDefinitions";
import { evaluateCodeBlockExpression } from "../../Utils/codeblock/evaluateCodeBlockExpression";
import { toStringCodeBlockExpression } from "../../Utils/codeblock/toStringCodeBlockExpression";

export const ArrayPushStatements: CodeBlockStatementGenerator[] = portTypesWithTags(["common"], ["array"]).map((type) => {
  var self: CodeBlockStatementGenerator = {
    id: `Array/Push/${type}`,
    execute(block, context) {
      const result = evaluateCodeBlockExpression(block.parameters.value, context);
      const variableName = evaluateCodeBlockExpression(block.parameters.target, context);
      if (context[variableName]) {
        context[variableName].value = [...context[variableName].value, result];
      } else {
        console.warn(`Trying to asign variable ${variableName} which does not exist`);
      }
    },
    create() {
      const data: CodeBlockStatement = {
        type: self.id,
        parameters: {
          target: {
            type: `variable`,
            targetType: `array-${type}` as PortType,
          },
          value: {
            type: "expression",
            targetType: type,
            constantValue: PortTypeDefinitions[type].createDefaultValue(),
            expression: null,
          },
        },
      };
      return data;
    },
    toString(statement) {
      return `Push ${toStringCodeBlockExpression(statement.parameters.value)} to array ${toStringCodeBlockExpression(statement.parameters.target)}`;
    },
  };
  return self;
});
