interface TypenoDistribution {
  uuid_id: string,
  adults: number,
  children: number | string,
  serial_id: number,
  request_time: string,
  children_max_age: number,
  children_min_age: number,
  product_serial_id: number,
  children_age: number[],
}

export const noDistribution: TypenoDistribution = {
  uuid_id: "",
  adults: 0,
  children: 0,
  serial_id: 0,
  request_time: "",
  children_max_age: 11,
  children_min_age: 0,
  product_serial_id: 0,
  children_age: [],
};