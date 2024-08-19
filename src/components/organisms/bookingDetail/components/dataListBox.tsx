import { GridAtom, TitleAtom } from "@/components/atoms";

export type BoxListData = {
  option?: string;
  value: string | number;
};
interface BoxListProps {
  title?: string;
  subTitle?: string;
  data: BoxListData[];
}
export const DataListBox = ({ title, subTitle, data }: BoxListProps) => {
  return (
    <GridAtom gap={2.3}>
      {title && <TitleAtom type="h2">{title}</TitleAtom>}
      <GridAtom gap={1}>
        {subTitle && (
          <TitleAtom
            type="h3"
            style={{
              color: "#397189",
              borderBottom: "1px solid #A3ABB0",
              width: "100%",
              maxWidth: 162,
              paddingBottom: 4,
              lineHeight: 1.5,
            }}
          >
            {subTitle}
          </TitleAtom>
        )}
        <GridAtom gap={1}>
          {data.map((item: BoxListData, index: number) => {
            if (!item.value) return;
            return (
              <GridAtom key={index + 1}>
                <p style={{ lineHeight: 1.5 }}>
                  {item.option && (
                    <strong style={{ fontWeight: 500 }}>{item.option}:</strong>
                  )}{" "}
                  {item.value}
                </p>
              </GridAtom>
            );
          })}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
