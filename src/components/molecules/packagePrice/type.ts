interface PriceInfoProps {
  style?: React.CSSProperties;
  textColor?: string;
  small?: boolean;
  step: number;
  onCallBack: (step: number) => void;
  onEstimatorCallBack?: () => void;
  request_uuid?: string;
  loading?: boolean;
}
