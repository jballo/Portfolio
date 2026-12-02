import "server-only";

export const GITHUB_LOGIN = "jballo";

const QUERY = `query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        weeks {
          contributionDays {
            date
            weekday
            contributionCount
            contributionLevel
          }
        }
      }
    }
  }
}`;

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

type LevelName = keyof typeof LEVELS;

export type ContributionLevel = (typeof LEVELS)[LevelName];

export interface ContributionDay {
  date: string;
  level: ContributionLevel;
}

export type ContributionWeek = (ContributionDay | null)[];

export interface RecentContributions {
  weeks: ContributionWeek[];
  total: number;
}

interface CalendarResponse {
  errors?: unknown[];
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          weeks?: {
            contributionDays?: {
              date: string;
              weekday: number;
              contributionCount: number;
              contributionLevel: LevelName;
            }[];
          }[];
        };
      };
    } | null;
  };
}

export async function getRecentContributions(
  weekCount: number,
): Promise<RecentContributions | null> {
  const token = process.env.GITHUB_CONTRIBUTIONS_TOKEN;
  if (!token) return null;

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_LOGIN } }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const json = (await response.json()) as CalendarResponse;
    if (json.errors?.length) return null;

    const calendarWeeks =
      json.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    if (!calendarWeeks || calendarWeeks.length < weekCount) return null;

    let total = 0;
    const weeks = calendarWeeks.slice(-weekCount).map((week) => {
      const days: ContributionWeek = Array.from({ length: 7 }, () => null);
      for (const day of week.contributionDays ?? []) {
        const level = LEVELS[day.contributionLevel];
        if (level === undefined || day.weekday < 0 || day.weekday > 6) continue;
        days[day.weekday] = { date: day.date, level };
        total += day.contributionCount;
      }
      return days;
    });

    return { weeks, total };
  } catch {
    return null;
  }
}
