export interface AppResponse {
  error?: ErrorWM;
  status_code: number;
  detail: string;
  data: any;
}

type ErrorWM = {
  message: string;
  name: string;
  stack: string;
};
