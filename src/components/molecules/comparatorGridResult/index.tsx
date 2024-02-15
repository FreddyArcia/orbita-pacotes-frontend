import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AgGridReact } from "ag-grid-react";

import {
  ButtonAtom,
  TitleAtom,
  GridAtom,
  InputTextAtom,
  SelectCheckmarksAtom,
  PopoverFiltersGrigAtom,
} from "../../atoms";

import { navigateTo } from "../../../utils";

import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { apiQueryResearch } from "../../../api/apiQuery";

import { ColDefsType, defautColDefs, testData } from "./defaultData";
import { TransformData } from "./hooks";

import "./style.css";
import { ApiResponse, DataGridType } from "./type";
import { defaultResultApi } from "./defaultData/defaultResultApi";
import { MainContext } from "../../organisms/comparatorForm-Old";
import { useAtom } from "jotai";
import { comparatorIdAtom, comparatorDataAtom } from "../../../store/";
import { scrollToTop } from "../../../hooks/useScrolling";

type ComparatorGridResultMoleculeType = {
  setFieldsData: any;
};

const repitFormData = (newDataFilds: ApiResponse) => {
  return {
    hotel: newDataFilds.hotel,
    country: newDataFilds.country,
    region: newDataFilds.region,
    pensionType: newDataFilds.pension_type,
    level: newDataFilds.booking_type,
    distribution: newDataFilds.distribution,
    checkInDate: newDataFilds.check_in,
    checkOutDate: newDataFilds.check_out,
  };
};

export const ComparatorGridResultMolecule = ({
  setFieldsData,
}: ComparatorGridResultMoleculeType) => {
  const [, setComparatorId] = useAtom(comparatorIdAtom);
  const [, setComparatorResult] = useAtom(comparatorDataAtom);

  const propsContext = useContext(MainContext);

  const gridRef = useRef<AgGridReact>(null);

  const [rowData, setRowData] = useState(testData);
  const [colDefs, setColDefs] = useState(defautColDefs);
  const [fullData, setFullData] = useState(defaultResultApi);
  const [isCronJob, setIsCronJob] = useState(true);

  const handleRepit = (idRow: number) => {
    const repitData = fullData.find((item: any) => {
      if (item.id === idRow) {
        return item;
      }
    });
    if (repitData) {
      setFieldsData(repitFormData(repitData));
      scrollToTop();
      propsContext?.setRepeatComparator(true);
    }
  };

  const handleGotoResult = (data: any) => {
    let idRow = data.action;

    const itemData = fullData.find((item: any) => {
      if (item.id === idRow) {
        return item;
      }
    });

    if (itemData) {
      let id = itemData.search_uuid;

      setComparatorResult(data);
      localStorage.setItem("comparatorResult", JSON.stringify(data));

      setComparatorId(id);
      localStorage.setItem("comparatorId", id);

      navigateTo("/result");
    }
  };

  useEffect(() => {
    let intervalId: any;

    const handleResearch = () => {
      if (isCronJob && import.meta.env.MODE !== "development") {
        apiQueryResearch()
          .then((result) => {
            setFullData(result);
            setRowData(TransformData(result));
          })
          .catch((err) => {
            console.warn("IsCronJob is not running", err);
            setIsCronJob(false);
          });
      } else if (import.meta.env.MODE === "development") {
        console.log("[Dev mode]");
        setIsCronJob(false);
        setRowData(TransformData(fullData));
      }
    };
    handleResearch();
    if (isCronJob) {
      intervalId = setInterval(handleResearch, 2000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isCronJob]);

  const containerStyle = useMemo(
    () => ({
      width: "100%",
      height: "410px",
    }),
    []
  );

  const handleChangeColumns = (e: Array<any>) => {
    const newColDefs = defautColDefs.filter((item) => e.includes(item.field));
    setColDefs(newColDefs);
  };

  const onFilterTextBoxChanged = useCallback((e: any) => {
    if (e) {
      gridRef.current?.api.setQuickFilter(e);
    }
  }, []);

  //Mudar este átomo
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const onCellClicked = (params: any) => {
    const colDef: ColDefsType = params.colDef;
    const data: DataGridType = params.data;
    if (colDef.field !== "action") {
      if (data.estado === 'Completo') {
        handleGotoResult(params.data);
      }
    } else {
      handleRepit(params.data.action);
    }
  };
  return (
    <GridAtom gap={4} nameClass="comparatorGridResultMolecule">
      <TitleAtom type="h2">Histórico de Pesquisas</TitleAtom>
      <GridAtom gap={3}>
        <GridAtom direction="row" gap={2}>
          <GridAtom lg={2.6} md={3} sm={3}>
            <InputTextAtom
              id="filter-text-box"
              type="text"
              onChangeCallback={onFilterTextBoxChanged}
              placeholder="Pesquisar nos resultados"
            />
          </GridAtom>
          <GridAtom lg={1.2} md={2} sm={2}>
            <ButtonAtom
              className="customBtnStyles"
              startIcon={<FilterAltIcon />}
              endIcon={<KeyboardArrowDownIcon />}
              onClick={handleClick}
              aria-describedby={"simple-popover"}
              variant="outlined"
            >
              Filtros
            </ButtonAtom>
            <PopoverFiltersGrigAtom
              anchorEl={anchorEl}
              setAnchorEl={setAnchorEl}
              id={"simple-popover"}
            />
          </GridAtom>
          <GridAtom lg={1.5} md={2} sm={2}>
            <SelectCheckmarksAtom
              options={defautColDefs}
              placeholder="Columnas"
              IconComponent={TableChartOutlinedIcon}
              onChangeCallback={handleChangeColumns}
            />
          </GridAtom>
        </GridAtom>
        <AgGridReact
          ref={gridRef}
          className={"ag-theme-alpine customGridStyles"}
          rowHeight={60}
          headerHeight={44}
          containerStyle={containerStyle}
          rowData={rowData}
          columnDefs={colDefs}
          onCellClicked={onCellClicked}
          rowSelection="single"
          pagination={rowData.length >= 5 && rowData.length > 5}
          paginationAutoPageSize={true}
        />
      </GridAtom>
    </GridAtom>
  );
};

export default ComparatorGridResultMolecule;
