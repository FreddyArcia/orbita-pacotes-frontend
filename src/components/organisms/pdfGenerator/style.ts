import { StyleSheet } from "@react-pdf/renderer";

const fontFamily = "Roboto";

export const styles = StyleSheet.create({
  page: {
    backgroundColor: "#f6f6f6",
    flexDirection: "column",
    padding: 16,
    gap: 32,
  },
  section: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    width: "100%",
    padding: 16,
    gap: 24,
    // flexGrow: 1,
  },
  row: {
    flexDirection: "row",
    display: "flex",
    width: "100%",
    gap: 16,
  },

  box: {
    width: "100%",
    gap: 8,
  },
  column: {
    flexDirection: "column",
    flex: 1,
  },
  columnW2: {
    flexDirection: "column",
    flex: 2,
  },
  columnW3: {
    flexDirection: "column",
    flex: 3,
  },
  columnW4: {
    flexDirection: "column",
    flex: 4,
  },
  columnW5: {
    flexDirection: "column",
    flex: 5,
  },
  columnW6: {
    flexDirection: "column",
    flex: 6,
  },
  columnW7: {
    flexDirection: "column",
    flex: 7,
  },
  columnW8: {
    flexDirection: "column",
    flex: 8,
  },
  columnW9: {
    flexDirection: "column",
    flex: 9,
  },
  columnW10: {
    flexDirection: "column",
    flex: 10,
  },
  columnW11: {
    flexDirection: "column",
    flex: 11,
  },
  columnW12: {
    flexDirection: "column",
    flex: 12,
  },
  title: {
    fontSize: 16,
    fontFamily: fontFamily,
    color: "#171F23",
    fontWeight: 700,
  },
  sub_title: {
    fontSize: 12,
    fontFamily: fontFamily,
    color: "#171F23",
    fontWeight: 500,
  },
  sub_title_bold: {
    fontSize: 12,
    fontFamily: fontFamily,
    color: "#171F23",
    fontWeight: 700,
  },
  tag: {
    fontSize: 10,
    fontFamily: fontFamily,
    padding: "4px 8px",
    border: "1px solid #67CEF9",
    borderRadius: 8,
    color: "#2B5769",
    fontWeight: 400,
  },
  text: {
    fontSize: 10,
    fontFamily: fontFamily,
    lineHeight: 1.2,
    color: "#31424C",
    fontWeight: 400,
  },
  text_bold: {
    fontSize: 10,
    lineHeight: 1.2,
    fontFamily: fontFamily,
    color: "#31424C",
    fontWeight: 600,
  },
  small_text: {
    fontSize: 9,
    lineHeight: 1.2,
    fontFamily: fontFamily,
    color: "#364954",
    fontWeight: 400,
    marginBottom: 2,
  },
  logo: {
    width: 148,
    marginBottom: 24,
    marginTop: 24,
  },
  icon: {
    width: 15,
    height: 15,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    textAlign: 'center',
    lineHeight: 1.2,
    fontFamily: fontFamily,
    color: "#364954",
    fontSize: 10,
  },
});
