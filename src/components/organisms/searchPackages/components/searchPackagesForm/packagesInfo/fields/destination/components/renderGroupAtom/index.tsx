import { ButtonAtom, GridAtom } from "@/components/atoms";
import { AutocompleteRenderGroupParams, styled } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { clearStrings } from "@/utils";

export const RenderGroupAtom = (params: AutocompleteRenderGroupParams) => {
  return (
    <GridAtom style={{ width: "100%" }}>
      <GroupHeader
        className={`${clearStrings(params.group)}`}
        style={{ width: "100%" }}
      >
        <GridAtom
          p={1}
          pl={2}
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          style={{ width: "100%" }}
        >
          <GridAtom style={{ flex: 10 }}>{params.group}</GridAtom>
          <GridAtom style={{ flex: 1, width: 20 }}>
            <ButtonAtom
              adVariant="ghostStyle"
              style={{ border: 0, minWidth: 30, width: 30 }}
              onClick={() => {
                // console.log("[RenderGroupAtom]", clearStrings(params.group));
                document
                  .querySelector(`.${clearStrings(params.group)}`)
                  ?.classList.toggle("brotherElementInactive");
              }}
            >
              <KeyboardArrowUpIcon className="btnIconAutocomplete" />
            </ButtonAtom>
          </GridAtom>
        </GridAtom>
      </GroupHeader>
      <GroupItems>{params.children}</GroupItems>
    </GridAtom>
  );
};

const GroupHeader = styled("div")({
  position: "sticky",
  top: -8,
  backgroundColor: "#F0FAFE",
  color: "#171F23",
  padding: 0,
  border: 0,
  minWidth: 25,
});

const GroupItems = styled("ul")({
  padding: 0,
  width: "100%",
});
