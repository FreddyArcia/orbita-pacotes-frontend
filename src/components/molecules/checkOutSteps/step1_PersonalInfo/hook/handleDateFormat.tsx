export const handleDateFormat = (dataDate: string) => {
    if (!dataDate) {
      return null;
    }

    const parts = dataDate.split("-");

    return {
      day: parseInt(parts[2], 10),
      month: parseInt(parts[1], 10),
      year: parseInt(parts[0], 10),
    };
  };