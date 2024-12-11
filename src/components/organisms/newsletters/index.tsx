import {
  ButtonAtom,
  CardAtom,
  ColumnAtom,
  ContainerAtom,
  GridAtom,
} from "@/components/atoms";
import { useNewsletters } from "./hooks/useNewsletters";
import { HeaderActions } from "./components/headerActions";
import { List, ListItemText, MenuItem } from "@mui/material";
import WatchLaterRoundedIcon from "@mui/icons-material/WatchLaterRounded";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { navigateTo } from "@/utils";
import { useEffect } from "react";
import { get_user_notifications } from "@/api/packages/notifications";

export const NewslettersOrganism = () => {
  const { handleActions, data } = useNewsletters();

  useEffect(()=>{
    get_user_notifications().then((result)=>{console.log(result)})
  },[])
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <HeaderActions onCallBack={handleActions} />

        <CardAtom>
          <List style={{ padding: 0 }}>
            {data.map((item, index) => {
              return (
                <div key={index + 1}>
                  <MenuItem
                    selected={!item.isRead}
                    onClick={() => navigateTo(`/booking/detail/${item.booking_id}`)}
                    style={{ gap: 16, padding: 16 }}
                  >
                    <WatchLaterRoundedIcon style={{ color: "#397189" }} />
                    <ColumnAtom flex={1}>
                      <ListItemText
                        style={{ whiteSpace: "break-spaces" }}
                        primary={item.title}
                        secondary={item.data}
                      />
                    </ColumnAtom>
                    <ButtonAtom
                      onClick={() => {}}
                      adVariant="iconStyle"
                      size="small"
                    >
                      <MoreVertIcon style={{ color: "#5E6D76" }} />
                    </ButtonAtom>
                  </MenuItem>
                </div>
              );
            })}
          </List>
        </CardAtom>
      </GridAtom>
    </ContainerAtom>
  );
};
