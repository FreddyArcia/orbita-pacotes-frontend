import { GroupedDataType, PreDataType } from "../type";

export const groupingFormData = (formData: PreDataType): GroupedDataType => {
    if (!formData) return {};

    const groupedData: GroupedDataType = {};
  
    Object.keys(formData).forEach((key) => {
      const value = formData[key];
      const parts = key.split('_');
      
      if (parts.length < 2) return;
  
      const group = parts[0];
      const lastPart = parts[parts.length - 1];
      let field, index;
  
      if (isNaN(Number(lastPart))) {
        field = parts.slice(1).join('_');
        index = 0;
      } else {
        field = parts.slice(1, parts.length - 1).join('_'); // Middle Part
        index = parseInt(lastPart) - 1;
      }
  
      if (!groupedData[`${group}_data`]) {
        groupedData[`${group}_data`] = [];
      }
  
      if (!groupedData[`${group}_data`][index]) {
        groupedData[`${group}_data`][index] = {};
      }
  
      groupedData[`${group}_data`][index][field] = value;
    });

    // Remove possible empty elements from the arrays of each group
    Object.keys(groupedData).forEach((groupKey) => {
        groupedData[groupKey] = groupedData[groupKey].filter(item => item !== undefined);
    });

    return groupedData;
};

export const ungroupingFormData = (groupedData: GroupedDataType): PreDataType => {
  if (!groupedData) return null;

  const preData: PreDataType = {};

  Object.keys(groupedData).forEach(groupKey => {
    const groupName = groupKey.replace('_data', '');
    const groupArray = groupedData[groupKey];
    
    groupArray.forEach((item, index) => {
      Object.keys(item).forEach(fieldKey => {
        const newKey = `${groupName}_${fieldKey}_${index + 1}`;
        preData[newKey] = item[fieldKey];
      });
    });
  });

  return preData;
};