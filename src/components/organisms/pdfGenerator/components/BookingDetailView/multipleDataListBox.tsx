import { BoxListData, DataListBox } from "./dataListBox";
import { styles } from "../../style";
import { View } from "@react-pdf/renderer";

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
  const chunkData = (arr: BoxListData[][], size: number) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };


  const groupedData = chunkData(data, 3);

  return (
    <View wrap={false} style={[styles.box, {gap: 24}]}>
      {groupedData.map((group, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {group.map((item, colIndex) => (
            <View
              wrap={false}
              key={colIndex}
              style={[styles.columnW3, styles.box]}
            >
              <DataListBox
                title={title}
                subTitle={subTitle ? `${subTitle} ${rowIndex * 3 + colIndex + 1}` : undefined}
                data={item}
              />
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};
