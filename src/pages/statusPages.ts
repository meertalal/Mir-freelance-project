export const statusPages = {
  "404": {
    code: "404",
    title: "Page not found",
    description: "The page you are looking for does not exist or has been moved.",
  },
  "500": {
    code: "500",
    title: "Internal server error",
    description: "The server ran into a problem while loading this page.",
  },
  "403": {
    code: "403",
    title: "Access forbidden",
    description: "You do not have permission to view this page.",
  },
  "401": {
    code: "401",
    title: "Unauthorized",
    description: "You do not have access to open this page.",
  },
  "503": {
    code: "503",
    title: "Service unavailable",
    description: "The website is temporarily unavailable.",
  },
  "502": {
    code: "502",
    title: "Bad gateway",
    description: "The server received an invalid response.",
  },
  maintenance: {
    code: "503",
    title: "Scheduled maintenance",
    description: "The website is offline for scheduled maintenance and will be back shortly.",
  },
} as const;

export type StatusPageKey = keyof typeof statusPages;
