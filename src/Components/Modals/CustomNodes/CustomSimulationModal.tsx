import { IconFunctionFilled } from "@tabler/icons-react";
import { NodeDefinition } from "../../../Types/NodeDefinition";
import { PortType } from "../../../Types/PortType";
import { useCustomNodeCreationContext } from "../../../Hooks/useCustomNodeCreationContext";
import { CustomFunctionModalNoLogic } from "./CustomFunctionModalNoLogic";
import { portTypesWithTags } from "../../../Types/PortTypeDefinitions";

const AvailableTypesInput: Array<PortType> = portTypesWithTags(["common"]);
const AvailableTypesOutput: Array<PortType> = portTypesWithTags(["common"]);;

export const CustomSimulationModalSettings = {
  creationTitle: "Create a simulation node",
  editionTitlePrefix: "Edit simulation node",
  subtitle: "Update some simulation variable based on their previous value and some input value.",
  icon: IconFunctionFilled,
  inputTitle: "Inputs",
  inputTooltip: "These params can be passed from outside the simulation",
  inputPrefix: "input",
  outputTitle: "Simulations Variables",
  outputTooltip: "These parameters are saved in between runs.",
  outputPrefix: "state",
};

export function CustomSimulationModal({ close }: { close: () => void }) {
  const context = useCustomNodeCreationContext();
  const def = context.model as NodeDefinition;

  return (
    <CustomFunctionModalNoLogic
      close={close}
      nodeDefinition={def}
      availableTypesInput={AvailableTypesInput}
      availableTypesOutput={AvailableTypesOutput}
      settings={CustomSimulationModalSettings}
      {...context}
    />
  );
}
