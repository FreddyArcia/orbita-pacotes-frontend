interface SortedListsDataType {
  name?: string;
  itemText: string;
}
interface SortedListsType {
  className?: string;
  data: SortedListsDataType[];
  key?: string | number;
}

export const SortedListsAtom = ({ className, data, key }: SortedListsType) => {
  const renderListItems = (data: SortedListsDataType) => {
    return (
      <li key={data.name}>
        {data.name && <strong>{data.name}: </strong>} {data.itemText}
      </li>
    );
  };

  return (
    <ul
      key={key}
      style={{
        display: "flex",
        flexFlow: "column",
        gap: 8,
        lineHeight: 1.4,
      }}
      className={`SortedListsAtom ${className}`}
    >
      {data.map((item: SortedListsDataType) => {
        if (item.itemText) {
          return renderListItems(item);
        }
      })}
    </ul>
  );
};

export default SortedListsAtom;
