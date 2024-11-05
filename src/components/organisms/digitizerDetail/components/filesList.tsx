import {
  AccordionAtom,
  CardAtom,
  ColumnAtom,
  GridAtom,
  IconAtom,
  RowAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";

export const FilesList = () => {
  return (
    <CardAtom>
      <GridAtom gap={4} style={{ padding: "0px 8px" }}>
        <AccordionAtom
          expandIcon={
            <ColumnAtom p={4}>
              <KeyboardArrowDownRoundedIcon />
            </ColumnAtom>
          }
          initialExpanded={false}
          data={[
            {
              id: "outbound_flight",
              header: (
                <ColumnAtom p={4}>
                  <TitleAtom type="h2">Ficheiros (3)</TitleAtom>
                </ColumnAtom>
              ),
              content: (
                <ColumnAtom p={4} pt={0} gap={1}>
                  <RowAtom
                    gap={2}
                    alignItems="center"
                    style={{
                      padding: "8px 16px",
                      border: "1px solid #C1C7CA",
                      borderRadius: 8,
                    }}
                  >
                    <ColumnAtom
                      style={{ width: 24, flex: "none" }}
                      alignItems="center"
                      justifyContent="center"
                    >
                      <IconAtom icon="one-file" color="#78858C" size={24} />
                    </ColumnAtom>
                    <ColumnAtom flex={11}>
                      <TitleAtom type="h3">Ficheiro 1</TitleAtom>
                      <TextAtom color="#A3ABB0">61 MB</TextAtom>
                    </ColumnAtom>
                  </RowAtom>
                  <RowAtom
                    gap={2}
                    alignItems="center"
                    style={{
                      padding: "8px 16px",
                      border: "1px solid #C1C7CA",
                      borderRadius: 8,
                    }}
                  >
                    <ColumnAtom
                      style={{ width: 24, flex: "none" }}
                      alignItems="center"
                      justifyContent="center"
                    >
                      <IconAtom icon="one-file" color="#78858C" size={24} />
                    </ColumnAtom>
                    <ColumnAtom flex={11}>
                      <TitleAtom type="h3">Ficheiro 2</TitleAtom>
                      <TextAtom color="#A3ABB0">25 MB</TextAtom>
                    </ColumnAtom>
                  </RowAtom>
                  <RowAtom
                    gap={2}
                    alignItems="center"
                    style={{
                      padding: "8px 16px",
                      border: "1px solid #C1C7CA",
                      borderRadius: 8,
                    }}
                  >
                    <ColumnAtom
                      style={{ width: 24, flex: "none" }}
                      alignItems="center"
                      justifyContent="center"
                    >
                      <IconAtom icon="one-file" color="#78858C" size={24} />
                    </ColumnAtom>
                    <ColumnAtom flex={11}>
                      <TitleAtom type="h3">Ficheiro 3</TitleAtom>
                      <TextAtom color="#A3ABB0">31 MB</TextAtom>
                    </ColumnAtom>
                  </RowAtom>
                </ColumnAtom>
              ),
            },
          ]}
        />
      </GridAtom>
    </CardAtom>
  );
};
