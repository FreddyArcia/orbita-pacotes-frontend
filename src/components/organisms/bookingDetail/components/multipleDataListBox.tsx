import { GridAtom } from "@/components/atoms";
import { BoxListData, DataListBox } from "./dataListBox";
interface MultipleBoxListProps {
  title?: string;
  subTitle?: string;
  data: BoxListData[][];
}
export const MultipleDataListBox = ({
  title,
  subTitle,
  data,
}: MultipleBoxListProps) => {
  return (
    <GridAtom direction="row" gap={4} style={{ flexFlow: "wrap" }}>
      {data.map((item, index: number) => {
        return (
          <GridAtom
            key={index + 1}
            style={{
              width: "auto",
              flex: '1 0 33.333%',
              maxWidth: 430,
              minWidth: 280,
            }}
          >
            <DataListBox
              title={title}
              subTitle={subTitle ? `${subTitle} ${index + 1}` : undefined}
              data={item}
            />
          </GridAtom>
        );
      })}
    </GridAtom>
  );
};
