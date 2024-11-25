import { useMemo, useState } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { Packages } from "@/api/packages/filterAndSearch/type";
import "./style.css";
import { GridAtom, LabelAtom, SelectAtom } from "@/components/atoms";
import Fuse from "fuse.js";
import { RenderGroupAtom } from "../renderGroupAtom";

export interface OptionAuto {
  key: string;
  uuid_id: string;
  product_id: string;
  destination_serial_id: number;
  label: string;
  product_operator: string;
}

interface Props {
  packages: Array<Packages> | null;
  callBack: (data: OptionAuto | null) => void;
}

export default function AutocompletePackages({
  packages,
  callBack,
}: Readonly<Props>) {
  const [autocompletevalue, setAutocompletevalue] = useState<any>(null);

  const options = useMemo(() => {
    setAutocompletevalue(null)
    if (!packages) {
      return null;
    }
    return packages
      .map((pkg: Packages, index: number): OptionAuto => {
        return {
          ...pkg,
          key: `${index + 1}`,
          label: `${pkg.product_operator} §§§ ${pkg.product_name}`,
        };
      })
      .sort((a, b) => -b.product_operator.localeCompare(a.product_operator));
  }, [packages]);

  const fuse = useMemo(() => {
    return (
      options &&
      new Fuse(options, {
        keys: ["label"],
        includeScore: true,
        threshold: 0.35,
      })
    );
  }, [options]);

  const filterOptions = (options: any, { inputValue }: any): OptionAuto[] => {
    if (inputValue === "") {
      return options;
    }
    return (
      fuse
        ?.search(inputValue.replace(" §§§", ""))
        .map((result) => result.item) ?? []
    );
  };

  const handleSplitText = (text: string) => text.split(" §§§")[1];

  const handleOnChange = (newValue: OptionAuto) => {
    if (!newValue) {
      setAutocompletevalue(null);
      callBack(null);
    } else {
      const newData: OptionAuto = {
        ...newValue,
        label: handleSplitText(newValue.label),
      };
      setAutocompletevalue(newData);
      callBack(newData);
    }
  };


  if (!packages) {
    return (
      <GridAtom>
        <LabelAtom disabled={true} htmlFor="destination" important={true}>
          Pacote
        </LabelAtom>
        <SelectAtom
          disabled={true}
          placeholder="Selecionar"
          options={[]}
          onChangeCallback={() => {}}
        />
      </GridAtom>
    );
  }

  return (
    <GridAtom>
      <LabelAtom htmlFor="destination" important={true}>
        Pacote
      </LabelAtom>
      <Autocomplete
        id="grouped-packages-autocomplete"
        className="AutocompletePackages"
        fullWidth
        options={options!}
        groupBy={(option) => option.product_operator}
        getOptionLabel={(option) => option.label}
        isOptionEqualToValue={(option, value) => option.value === value.value}
        renderInput={(params) => (
          <TextField key={params.id} {...params} placeholder="Selecionar" />
        )}
        renderOption={(props, option) => (
          <li {...props} key={option.key}>
            <span>{handleSplitText(option.label)}</span>
          </li>
        )}
        renderGroup={(params) => (
          <li key={`${params.group}_${params.key}`}>
            <RenderGroupAtom {...params} />
          </li>
        )}
        value={autocompletevalue}
        onChange={(_event: any, newValue: OptionAuto) => {
          handleOnChange(newValue);
        }}
        filterOptions={filterOptions}
      />
    </GridAtom>
  );
}
