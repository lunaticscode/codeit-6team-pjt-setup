const getYMDFromDate = (srcDate: Date) => {
  const year = srcDate.getFullYear();
  const month = srcDate.getMonth() + 1;
  const date = srcDate.getDate();

  return `${year}-${month}-${date}`; // 2025-12-15
};
