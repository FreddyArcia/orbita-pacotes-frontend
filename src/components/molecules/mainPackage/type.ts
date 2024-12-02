interface MainPackageMoleculeProps {
  step: number;
  onCallBack: (step: number) => void;
  onEstimatorCallBack?: () => void;
  setStartListValue: React.Dispatch<React.SetStateAction<number>>;
  allServicesInclided?: boolean;
  request_uuid?: string;
  loading?: boolean;
}
