import { CardActions, CardHeader, IconButton } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { ExpandMore } from "..";

export const CardHeaderAtom = ({
  expanded,
  header,
  collapseData,
  handleExpandClick
}: {
  expanded: boolean;
  header: Header;
  collapseData: CollapseData;
  handleExpandClick: () => void
}) => {
  return (
    <CardHeader
      className={"CardHeade"}
      action={
        <div>
          {header.haveMenu && (
            <IconButton aria-label="settings">
              <MoreVertIcon />
            </IconButton>
          )}
          {collapseData?.inHeader && (
            <CardActions disableSpacing>
              <ExpandMore
                expand={expanded}
                onClick={handleExpandClick}
                aria-expanded={expanded}
                aria-label="show more"
              >
                <ExpandMoreIcon />
              </ExpandMore>
            </CardActions>
          )}
        </div>
      }
      title={header.title!}
      subheader={header.subheader!}
    />
  );
};
