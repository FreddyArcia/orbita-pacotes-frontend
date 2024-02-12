export const CronJobResearch = (
  fn: () => Promise<any>
): (() => void) => {
  let lastResult: any;
  let interval: boolean = true;

  const executeFunction = async () => {
    try {
      const newResult = await fn();
      if (lastResult !== undefined && newResult !== lastResult) {
        return newResult
      }
      lastResult = newResult;
    } catch (error) {
      console.error("[Error] [CronJobResearch]", error);
      if (interval) interval = false;
      return error
    }
  };
  return () => {
    if (interval) {
      setInterval(() => {
        executeFunction();
      }, 2000);
    }
  };
};
