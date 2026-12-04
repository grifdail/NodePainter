import { Menu, MenuItem } from "@szhsin/react-menu";
import { IconPlus } from "@tabler/icons-react";
import styled from "styled-components";

export const CategoryButton = styled.button<{ selected?: boolean }>`
  color: var(--color-text);
  background: ${(props) => (props.selected ? "var(--color-selected)" : "none")};
  border: none;
  border-radius: var(--padding-medium);
  padding: var(--padding-small);
  text-transform: capitalize;
  text-decoration: ${(props) => (props.selected ? "underline" : "none")};
  font-weight: ${(props) => (props.selected ? "bold" : "normal")};
  display: inline-block;

  &::after {
    display: block;
    content: attr(title);
    font-weight: bold;
    height: 1px;
    color: transparent;
    overflow: hidden;
    visibility: hidden;
    text-transform: capitalize;
  }

  &:hover {
    background: var(--color-selected);
  }

  @media (max-width: 840px), (max-height: 500px) {
    font-size: 12px;
  }
`;

export const CategorySectionRoot = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--padding-small);
  min-height: 32px;
  align-self: stretch;
  
`;



export const CategorySection = ({ options, onClick, useShrink, sort }: { options: Record<string, boolean>; onClick: (name: string) => void; useShrink?: boolean; sort?: (a: string, b: string) => number }) => {

    return (
        <CategorySectionRoot>
            {Object.entries(options).map(([name, isSelected]) => (
                <CategoryButton key={name} selected={isSelected} onClick={() => onClick(name)} title={name}>
                    {name}
                </CategoryButton>
            ))}
        </CategorySectionRoot>
    );
};
