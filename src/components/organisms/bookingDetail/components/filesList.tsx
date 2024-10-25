import { CardAtom, GridAtom, TitleAtom } from "@/components/atoms";
import useWindowSize from "@/hooks/useWindowSize";
import DescriptionIcon from "@mui/icons-material/Description";

export const FilesList = () => {
  const { width } = useWindowSize();
  return (
    <CardAtom>
      <GridAtom
        p={width >= 768 ? 5 : 3}
        pt={width >= 768 ? 4 : 2}
        pb={width >= 768 ? 4 : 2}
        gap={width >= 768 ? 3 : 2}
      >
        <TitleAtom type="h2" style={{ fontWeight: 500 }}>
          Ficheiros (3)
        </TitleAtom>
        <GridAtom gap={1}>
          <CardAtom style={{ border: "1px solid #C1C7CA" }}>
            <GridAtom
              p={2}
              pt={1}
              pb={1}
              gap={2}
              direction="row"
              alignItems="center"
            >
              <GridAtom style={{ width: "auto", flex: "initial" }}>
                <DescriptionIcon style={{ color: "#78858C" }} />
              </GridAtom>
              <GridAtom style={{ width: "auto", flex: 1 }}>
                <p>Ficheiro 1</p>
                <p style={{ color: "#A3ABB0" }}>0,75MB</p>
              </GridAtom>
            </GridAtom>
          </CardAtom>
          <CardAtom style={{ border: "1px solid #C1C7CA" }}>
            <GridAtom
              p={2}
              pt={1}
              pb={1}
              gap={2}
              direction="row"
              alignItems="center"
            >
              <GridAtom style={{ width: "auto", flex: "initial" }}>
                <DescriptionIcon style={{ color: "#78858C" }} />
              </GridAtom>
              <GridAtom style={{ width: "auto", flex: 1 }}>
                <p>Ficheiro 2</p>
                <p style={{ color: "#A3ABB0" }}>2,52MB</p>
              </GridAtom>
            </GridAtom>
          </CardAtom>
          <CardAtom style={{ border: "1px solid #C1C7CA" }}>
            <GridAtom
              p={2}
              pt={1}
              pb={1}
              gap={2}
              direction="row"
              alignItems="center"
            >
              <GridAtom style={{ width: "auto", flex: "initial" }}>
                <DescriptionIcon style={{ color: "#78858C" }} />
              </GridAtom>
              <GridAtom style={{ width: "auto", flex: 1 }}>
                <p>Ficheiro 3</p>
                <p style={{ color: "#A3ABB0" }}>1,21MB</p>
              </GridAtom>
            </GridAtom>
          </CardAtom>
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
