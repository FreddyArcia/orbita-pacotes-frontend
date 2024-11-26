import { PackageHotel } from "@/api/packages/type";
import { GridAtom, LabelAtom, RangePriceAtom } from "@/components/atoms";
import { getPriceRange } from "@/components/molecules/packageOptions/libs/getPriceRange";
import { useEffect, useState } from "react";

export const FilterByPrice = ({
  onFilter,
  originalData,
}: {
  onFilter: (minPrice: number, maxPrice: number) => void;
  originalData: PackageHotel;
}) => {
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });
  useEffect(() => {
    const range = getPriceRange(originalData);
    setPriceRange(range);
  }, [originalData]);
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Preço</strong>
      </LabelAtom>
      <RangePriceAtom
        onChangeCallback={(minPrice, maxPrice) => onFilter(minPrice, maxPrice)}
        initialMin={priceRange.min}
        initialMax={priceRange.max}
      />
    </GridAtom>
  );
};
