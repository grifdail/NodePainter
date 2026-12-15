import { Icon, IconEdit } from "@tabler/icons-react";
import { SettingDefinition } from "../../../Types/SettingDefinition";
import { Button } from "../../Generics/Button";
import { ButtonGroup } from "../../StyledComponents/ButtonGroup";
import { SettingComponent } from "../../../Types/SettingComponent";
import { SettingProps } from "../../../Types/SettingProps";
import styled from "styled-components";
import { NodeDefinitionWithOwnSetting } from "../../../Types/NodeDefinition";

const Body = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: stretch;
  align-items: stretch;
  flex-direction: column;
  padding: 0;
  margin: 0;
  & > div.file,
  & img {
    flex-grow: 1;
    display: block flex;
    object-fit: contain;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.2);
    max-height: 180px;
    background: var(--gradient-transparent);
  }
  & svg {
    height: 50%;
    width: 50%;
  }
`;

export function generateModalOwnSetting(onClick: (args: SettingProps<any>) => void, label: string = "Edit", icon: Icon = IconEdit) {
    const Setting: Pick<NodeDefinitionWithOwnSetting, "getSettingSize" | "SettingUI"> = {
        SettingUI: function (props: SettingProps<any>) {
            return (
                <Body>
                    <ButtonGroup>
                        <Button
                            onClick={() =>
                                onClick(props)
                            }
                            label={label}
                            icon={icon}
                        />
                    </ButtonGroup>
                </Body>
            );
        },
        getSettingSize: function (): number {
            return 60;
        }
    };
    return Setting
}