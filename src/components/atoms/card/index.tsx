import {
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Collapse,
  IconButton,
  IconButtonProps,
  styled,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import "./index.css";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useState } from "react";

interface ExpandMoreProps extends IconButtonProps {
  expand: boolean;
}

interface CollapseData {
  cardActions?: boolean;
  inHeader?: boolean;
  body: React.ReactNode;
  fullAction?: boolean;
}

interface Header {
  action?: React.ReactNode;
  haveMenu?: boolean;
  title?: React.ReactNode;
  subheader?: string;
  active: boolean;
}

interface CardAtomPropsIt {
  type?: "card" | "box";
  className?: string;
  header?: Header;
  children: React.ReactNode;
  collapseData?: CollapseData;
  extraStyle?: any;
}

const ExpandMore = styled((props: ExpandMoreProps) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? "rotate(0deg)" : "rotate(180deg)",
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
}));

export const CardAtom = ({
  type,
  className,
  header,
  children,
  collapseData,
  extraStyle,
}: CardAtomPropsIt) => {
  const [expanded, setExpanded] = useState(false);
  const [haveImg, setHaveImg] = useState(false);

  const handleExpandClick = () => {
    setHaveImg(false);
    setExpanded(!expanded);
  };

  return (
    <Card
      className={`${className} CardAtom ${type ? "Card_" + type : ""}`}
      elevation={0}
      style={{ ...extraStyle }}
    >
      {header?.active && (
        <CardHeader
          className={'CardHeade'}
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
      )}
      {haveImg && (
        <CardMedia
          component="img"
          height="194"
          image="/static/images/cards/paella.jpg"
          alt="Paella dish"
        />
      )}
      <CardContent>{children}</CardContent>
      {collapseData?.cardActions && !collapseData?.inHeader && (
        <div className={`CardActions ${collapseData.fullAction ? 'FullAction' : ""}`}>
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
        </div>
      )}
      {collapseData?.body && (
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <CardContent>{collapseData?.body}</CardContent>
        </Collapse>
      )}
    </Card>
  );
};
