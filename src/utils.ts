/* eslint-disable @typescript-eslint/no-explicit-any */
import { JobService, UserService, Preview } from "windmill-client";
import { WORKSPACE } from "./consts";

declare global {
  // eslint-disable-next-line no-var
  var windmill:
    | {
        workspace: string | undefined;
        email: string | undefined;
        username: string | undefined;
      }
    | undefined;
}

export const workspace: string =
  globalThis.windmill?.workspace ?? import.meta.env.VITE_WORKSPACE;
export const email: string =
  globalThis.windmill?.email ?? import.meta.env.VITE_EMAIL;
export const username: string =
  globalThis.windmill?.username ?? import.meta.env.VITE_USERNAME;

export function getUser() {
  return import.meta.env.USER;
}

export async function executeInlineScript(
  language: "deno" | "python3" | "bash" | "go",
  content: string,
  args: any
): Promise<any> {
  const uuid = await JobService.runScriptPreview({
    workspace: workspace,
    requestBody: {
      content,
      args,
      language: language as Preview.language,
    },
  });
  return getResult(uuid);
}

export async function executeWorkspaceScript(
  path: string,
  args: any
): Promise<any> {
  const uuid = await JobService.runScriptByPath({
    workspace: workspace,
    path,
    requestBody: args,
  });
  return getResult(uuid);
}

export async function executeWorkspaceFlow(
  path: string,
  args: any
): Promise<any> {
  const uuid = await JobService.runFlowByPath({
    workspace: workspace,
    path,
    requestBody: args,
  });
  return getResult(uuid);
}

export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getResult(uuid: string): Promise<any> {
  while (true) {
    const res = await JobService.getCompletedJobResultMaybe({
      workspace: workspace,
      id: uuid,
    });
    if (res.completed) {
      return res.result;
    }
    await delay(100);
  }
}

export async function whoami() {
  const res = await UserService.whoami({ workspace: WORKSPACE });
  return res;
}

export const camelize = (string: string): string => {
  return string
    .split(" ")
    .map((word, index) =>
      index === 0 ? word.toLowerCase() : word[0].toUpperCase() + word.slice(1)
    )
    .join("");
};

export const capitalize = (word: string): string =>
  `${word[0].toUpperCase()}${word.slice(1)}`;

export const hexToRGB = (hex: string): string => {
  const r = parseInt(hex.slice(1, 3), 16),
    g = parseInt(hex.slice(3, 5), 16),
    b = parseInt(hex.slice(5, 7), 16);

  return `${r}, ${g}, ${b}`;
};

export const getDifference = (
  value: number,
  prevValue: number
): string | null =>
  prevValue !== 0
    ? `${((Math.abs(value - prevValue) / prevValue) * 100).toFixed(0)}%`
    : "100%";

export const normalizeProp = (
  prop: string | number | [number, number]
): string =>
  typeof prop === "number"
    ? `${prop}px`
    : (Array.isArray(prop) && `${prop[0]}px ${prop[1]}px`) || prop.toString();

export const getSmoothRandom = (factor: number, start: number): number => {
  const halfEnvelope = 1 / factor / 2;
  const max = Math.min(1, start + halfEnvelope);
  const min = Math.max(0, start - halfEnvelope);

  return Math.random() * (max - min) + min;
};

export const shadeColor = (color: string, percent: number): string => {
  let R = parseInt(color.substring(1, 3), 16);
  let G = parseInt(color.substring(3, 5), 16);
  let B = parseInt(color.substring(5, 7), 16);

  R = parseInt(((R * (100 + percent)) / 100).toString());
  G = parseInt(((G * (100 + percent)) / 100).toString());
  B = parseInt(((B * (100 + percent)) / 100).toString());

  R = R < 255 ? R : 255;
  G = G < 255 ? G : 255;
  B = B < 255 ? B : 255;

  const RR = R.toString(16).length == 1 ? "0" + R.toString(16) : R.toString(16);
  const GG = G.toString(16).length == 1 ? "0" + G.toString(16) : G.toString(16);
  const BB = B.toString(16).length == 1 ? "0" + B.toString(16) : B.toString(16);

  return "#" + RR + GG + BB;
};

export const hexToHSL = (hex: string): { h: number; s: number; l: number } => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);

  if (result) {
    let r = parseInt(result[1], 16);
    let g = parseInt(result[2], 16);
    let b = parseInt(result[3], 16);
    (r /= 255), (g /= 255), (b /= 255);
    const max = Math.max(r, g, b),
      min = Math.min(r, g, b);
    let h, s;
    const l = (max + min) / 2;
    if (max == min) {
      h = s = 0; // achromatic
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        case b:
          h = (r - g) / d + 4;
          break;
        default:
          h = 0;
      }
      h /= 6;
    }
    return {
      h,
      s,
      l,
    };
  } else {
    throw new Error("Non valid HEX color");
  }
};

export const formatNumberWithCommas = (value: number): string => {
  const prevValue = Number(value.toFixed(2));
  return prevValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};
export const msToH = (ms: number): number => Math.floor(ms / 3600000);

export const hToMS = (h: number): number => h * 3600000;

export const navigateTo = (path: string) => {
  window.location.hash = `#${path}`;
};

export const scrollToTop = (): void => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

export const scrollToTopSive = (size: number) => {
  window.scrollTo({
    top: size,
    behavior: "smooth",
  });
};

export function clearStrings(input: string): string {
  const lowerCaseString = input.toLowerCase();

  const slug = lowerCaseString
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  return slug;
}

export function formatBytes(bytes: number): string {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let index = 0;

  while (bytes >= 1024 && index < units.length - 1) {
    bytes /= 1024;
    index++;
  }

  return `${bytes.toFixed(2)} ${units[index]}`;
}

export const downloadFile = async (url: string, fileName: string) => {
  const cleanedFileName = clearStrings(fileName);

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch: ${response.status} ${response.statusText}`
      );
    }
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = cleanedFileName;
    link.target = "_blanck";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Error downloading the file:", error);
  }
};

export const fetchAndDownloadFile = async (
  apiUrl: string,
  fileName: string
) => {
  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(
        `Error fetching the file: ${response.status} ${response.statusText}`
      );
    }

    const contentType = response.headers.get("Content-Type");

    const blob = await response.blob();

    let fileExtension = "";
    if (contentType) {
      const mimeTypeMap: { [key: string]: string } = {
        "image/jpeg": ".jpg",
        "image/png": ".png",
        "image/webp": ".webp",
        'image/svg+xml': '.svg', 
        "application/pdf": ".pdf",
        'text/csv': '.csv',
        "text/plain": ".txt",
        // Tipos de archivos de Microsoft Office
        "application/msword": ".doc",
        "application/vnd.ms-excel": ".xls",
        "application/vnd.ms-powerpoint": ".ppt",
      };
      fileExtension = mimeTypeMap[contentType] || "";
    }

    const finalFileName = fileName.includes(".")
      ? fileName
      : `${fileName}${fileExtension}`;

    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = finalFileName;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Error downloading the file:", error);
  }
};


export const uxDateFormat = (dateStr: string, smallYear?: boolean): string => {
  //dateStr YYYY-MM-DD || 2024-08-27 13:51:56.429414 || 2024-08-23T10:27:19.840703
  const date = dateStr?.split("T")[0]?.split(" ")[0];
  const dateParts = date?.split("-");

  if (!dateParts || dateParts.length !== 3) {
    return dateStr;
  }

  const [year, month, day] = dateParts;

  if (smallYear) {
    return `${day}/${month}/${year.slice(-2)}`;
  }

  return `${day}/${month}/${year}`;
};

export const ToDay = (): { date: string; time: string } => {
  const now = new Date();
  // YYYY-MM-DD
  const date = now.toISOString().split("T")[0];
  // HH:MM:SS
  const time = now.toTimeString().split(" ")[0];

  return {
    date,
    time,
  };
};