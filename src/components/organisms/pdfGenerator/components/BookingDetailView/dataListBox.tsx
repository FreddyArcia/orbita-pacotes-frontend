import { Text, View } from "@react-pdf/renderer";
import { styles } from "../../style";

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
    <View style={styles.box}>
      {title && <Text style={styles.title}>{title}</Text>}
      <View style={styles.box}>
        {subTitle && (
          <Text
            style={[
              styles.sub_title,
              {
                color: "#397189",
                borderBottom: "1px solid #A3ABB0",
                width: "100%",
                lineHeight: 1.5,
              },
            ]}
          >
            {subTitle}
          </Text>
        )}
        <View style={[styles.box, {gap: 6}]}>
          {data.map((item: BoxListData, index: number) => {
            if (!item.value) return;
            return (
              <View style={styles.box} key={index + 1}>
                <Text style={styles.text}>
                  {item.option && (
                    <Text style={[styles.text, {color: '#000'}]}>{item.option}:</Text>
                  )}{" "}
                  <Text style={[styles.text]}>
                    {item.value}
                  </Text>
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};
