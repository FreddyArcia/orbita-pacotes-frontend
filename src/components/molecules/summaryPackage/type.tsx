import { PackageDataIt } from "@/api/packages/type";

export interface SummaryPackageProps {
  data: PackageDataIt;
  step: number;
  onCallBack: (step: number) => void;
  onEstimatorCallBack?: () => void;
  setStartListValue?: React.Dispatch<React.SetStateAction<number>>;
  allServicesInclided?: boolean;
  sectionPriceNode?: React.ReactNode;
  isSelected?: boolean;
  request_uuid?: string;
  loading?: boolean;
  provider?: string;
}
