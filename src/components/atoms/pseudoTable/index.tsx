import useWindowSize from "@/hooks/useWindowSize";
import { GridAtom, TitleAtom } from "..";

interface PseudoTableProps {
  headData: string[];
  boddyData: Array<Array<string>>;
}

export const PseudoTable = ({ headData, boddyData }: PseudoTableProps) => {
  const {width} = useWindowSize()
  return (
    <GridAtom style={{ overflow: "auto" }}>
      <GridAtom gap={3} pb={width >= 768 ? 1 : 2}>
        <GridAtom direction="row" gap={ width >= 768 ? 3 : 2} style={{ flexFlow: "nowrap" }}>
          {headData.map((item: string, index: number) => {
            return (
              <GridAtom
                key={`${item}_${index + 1}`}
                gap={2}
                style={{
                  flex: index === 0 ? 12 - headData.length : 1,
                  width: "initial",
                  minWidth: index === 0 ? 200 : 85,
                }}
              >
                <TitleAtom type="span">
                  <strong> {item} </strong>
                </TitleAtom>
              </GridAtom>
            );
          })}
        </GridAtom>
        <GridAtom gap={3}>
          {boddyData.map(
            (groupItems: Array<string>, index: number) => {
              return (
                <GridAtom
                  key={`${groupItems}_${index + 1}`}
                  direction="row"
                  gap={ width >= 768 ? 3 : 2}
                  style={{ flexFlow: "nowrap" }}
                >
                  {groupItems.map(
                    (item: string | React.ReactNode, i: number) => {
                      if (i < headData.length) {
                        return (
                          <GridAtom
                            key={`${item}_${i + 1}`}
                            gap={2}
                            style={{
                              flex: i === 0 ? 12 - headData.length : 1,
                              width: "initial",
                              minWidth: i === 0 ? 200 : 85,
                            }}
                          >
                            {item}
                          </GridAtom>
                        );
                      }
                    }
                  )}
                </GridAtom>
              );
            }
          )}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
