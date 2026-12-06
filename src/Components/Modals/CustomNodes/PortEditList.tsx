import { IconInfoCircle, IconPlus } from "@tabler/icons-react";
import { PortDefinition } from "../../../Types/PortDefinition";
import { InvisibleButton } from "../../Generics/Button";
import { PortEdit } from "./PortEdit";
import styled from "styled-components";
import { useCallback, useState } from "react";
import { useListManipulator } from "../../../Hooks/useListManipulator";
import { InputProps } from "../../Generics/Inputs/InputProps";
import { FieldsetStyled } from "../../StyledComponents/Fieldset";
import { PortTypeDefinitions } from "../../../Types/PortTypeDefinitions";
import { PortType } from "../../../Types/PortType";

const SectionStyled = styled.section`
  ${FieldsetStyled} & {
    flex-grow: 1;
  }
`;

const HeaderStyled = styled.header`
  display: flex;
  justify-content: stretch;
  align-items: center;
  gap: var(--padding-small);

  & span {
    flex-grow: 1;
  }
  & h3 {
    margin: 0;
  }
`;

type PortEditListProps = {
  ports: PortDefinition[];
  label: string;
  tooltip?: string;
  prefix?: string;
  availableTypes: PortType[];
  onChange?: (newList: PortDefinition[]) => void;
};

export const PortEditList = ({ ports, label, prefix, tooltip, onChange, availableTypes }: PortEditListProps) => {
  const [selected, setSelected] = useState<number | null>(null);
  const readOnly = onChange === undefined;

  const toggle = useCallback(
    (id: number) => {
      if (selected === id) {
        setSelected(null);
      } else {
        setSelected(id);
      }
    },
    [selected]
  );

  const {
    change,
    remove,
    addNew: addNewRaw,
  } = useListManipulator(ports, onChange as any, () => ({
    id: `${prefix}_${ports.length}`,
    type: availableTypes[0],
    defaultValue: PortTypeDefinitions[availableTypes[0]].createDefaultValue(),
  }));

  const addNew = () => {
    setSelected(ports.length);
    addNewRaw();
  };

  return (
    <SectionStyled>
      <HeaderStyled>
        <h3>{label}</h3>
        {tooltip && (
          <IconInfoCircle
            data-tooltip-id="tooltip"
            data-tooltip-content={tooltip}></IconInfoCircle>
        )}
        <span></span>
        {!readOnly && (
          <InvisibleButton
            icon={IconPlus}
            onClick={() => addNew()}></InvisibleButton>
        )}
      </HeaderStyled>
      {ports.map((port, i) => (
        <PortEdit
          open={selected === i}
          onOpen={() => toggle(i)}
          key={i}
          port={port}
          index={i}
          availableTypes={availableTypes}
          onChangePort={readOnly ? undefined : change}
          onDeletePort={readOnly ? undefined : remove}
        />
      ))}
    </SectionStyled>
  );
};

/**
 * Same as PortEditList but as an Input
 */
export const PortEditListInput = ({ value, onChange, disabled, ...passtrough }: InputProps<PortDefinition[]>) => {
  return (
    <PortEditList
      label={""}
      availableTypes={[]}
      ports={value}
      onChange={disabled ? undefined : onChange}
      {...passtrough}
    />
  );
};
