export const mapResultToNamedObject = (data: any[]) => {
  return data.reduce((acc, { name, ...rest }) => {
    acc[name] = rest;
    return acc;
  }, {} as Record<string, any>);
};
