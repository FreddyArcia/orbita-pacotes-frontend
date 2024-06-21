import { GridAtom, TitleAtom } from "..";

interface PseudoTableProps {
  headData: string[] | React.ReactNode[];
  boddyData: Array<Array<string | React.ReactNode>>;
}

export const PseudoTable = ({ headData, boddyData }: PseudoTableProps) => {
  return (
    <GridAtom gap={3}>
      <GridAtom direction="row" gap={2}>
        {headData.map((item: string | React.ReactNode, index: number) => {
          return (
            <GridAtom
              key={`${item}_${index + 1}`}
              gap={2}
              style={{
                flex: index === 0 ? 12 - headData.length : 1,
                width: "initial",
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
          (groupItems: Array<string | React.ReactNode>, index: number) => {
            return (
              <GridAtom
                key={`${groupItems}_${index + 1}`}
                direction="row"
                gap={2}
              >
                {groupItems.map((item: string | React.ReactNode, i: number) => {
                  if (i < headData.length) {
                    return (
                      <GridAtom
                        key={`${item}_${i + 1}`}
                        gap={2}
                        style={{
                          flex: i === 0 ? 12 - headData.length : 1,
                          width: "initial",
                        }}
                      >
                        {item}
                      </GridAtom>
                    );
                  }
                })}
              </GridAtom>
            );
          }
        )}
      </GridAtom>
    </GridAtom>
  );
};
