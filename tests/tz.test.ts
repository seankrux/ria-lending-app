import { describe, expect, it } from "vitest";
import { formatLongDate } from "../lib/tz";

describe("formatLongDate", () => {
  it("formats a valid date-only value without changing the day", () => {
    expect(formatLongDate("2024-02-29")).toBe("February 29, 2024");
  });

  it.each(["", "2025-02-29", "2025-02-31", "2025-13-01", "2025-03-00"])(
    "shows a placeholder for an invalid calendar day %s",
    (input) => expect(formatLongDate(input)).toBe("—"),
  );
});
