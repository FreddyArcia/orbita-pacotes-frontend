import { DigitizerDetailFiles } from "@/api/packages/digitizers/type";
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
import { formatBytes } from "@/utils";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";

export const FilesList = (filesData: DigitizerDetailFiles) => {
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
                  <TitleAtom type="h2">
                    Ficheiros ({filesData.files_data.length})
                  </TitleAtom>
                </ColumnAtom>
              ),
              content: (
                <ColumnAtom p={4} pt={0} gap={1}>
                  {filesData.files_data.map((file, fInx) => (
                    <RowAtom
                      key={fInx + 1}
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
                        <TitleAtom type="h3">{file.file_name}.{file.file_type.toLowerCase()}</TitleAtom>
                        <TextAtom color="#A3ABB0">{formatBytes(file.file_size)}</TextAtom>
                      </ColumnAtom>
                    </RowAtom>
                  ))}
                </ColumnAtom>
              ),
            },
          ]}
        />
      </GridAtom>
    </CardAtom>
  );
};
