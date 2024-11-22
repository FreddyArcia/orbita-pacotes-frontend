export const slotProps = {
  paper: {
    elevation: 0,
    sx: {
      width: "90%",
      maxWidth: 483,
      overflow: "visible",
      filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.1))",
      mt: 1.5,
      "& .MuiAvatar-root": {
        width: 32,
        height: 32,
        ml: -0.5,
        mr: 1,
      },
      "&::before": {
        content: '""',
        display: "block",
        position: "absolute",
        top: 0,
        right: 14,
        width: 10,
        height: 10,
        bgcolor: "background.paper",
        transform: "translateY(-50%) rotate(45deg)",
        zIndex: 0,
      },
    },
  },
};

export const testData = [
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: false,
    booking_id: "123456",
  },
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: false,
    booking_id: "123456",
  },
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: true,
    booking_id: "123456",
  },
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: true,
    booking_id: "123456",
  },
  {
    title:
      "Reserva 23324354 irá implicar custos de cancelamento dentro de 7 dias",
    data: "Hoje, 16:20",
    isRead: true,
    booking_id: "123456",
  },
];
