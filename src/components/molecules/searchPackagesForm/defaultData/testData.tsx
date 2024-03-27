export const defaultDistributionData = [{
  room: 1,
  guests: [
    {
      guest_id: 1,
      type: "adult",
      age: 30,
    },
  ],
  childCount: 0,
  room_type: "",
}];

export const defaultDataForm = {
  starting_date: "",
  exit_point: "",
  number_of_nights: 1,
  distribution: defaultDistributionData,
};
