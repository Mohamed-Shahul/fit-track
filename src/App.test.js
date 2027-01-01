import {
  act,
  render,
  renderHook,
  screen,
  waitFor,
} from "@testing-library/react";
import PageHeader from "./components/common/page-header";
import useTodaysWokout from "./components/todays-workout/useTodayWorkout";
import {
  authenticate,
  clearUser,
  deleteSplit,
  getUser,
  registerUser,
  saveSplit,
} from "./services/user-service";
import { getLinks, normalizeUrl } from "./utilis/links";
import createAppTheme from "./theme";
import {
  DEFAULT_COLOR,
  getSavedColor,
  saveColor,
  THEME_COLORS,
} from "./theme-colors";
import { getContrastRatio } from "@mui/material/styles";
import * as queries from "./firebase/queries";
import {
  chooseTodaySplit,
  cleanNumber,
  getToday,
  getTodaySplit,
  pickSplitForDay,
} from "./utilis/workout";

jest.mock("./firebase/queries", () => ({
  findUserByEmail: jest.fn(),
  createUser: jest.fn(),
  writeDetails: jest.fn(),
  removeDetails: jest.fn(),
}));

const today = getToday();
const exercise = (name) => ({
  name,
  notes: "",
  reps: { set1Reps: 0 },
  weights: { set1Weights: 0 },
  links: [{ url: "https://example.com" }],
});
const makeRow = () => ({
  id: "u1",
  EMAIL: "a@b.co",
  USER_NAME: "A",
  PASSWORD: "password1",
  DETAILS: {
    "Arms v1.5": { [today]: { workoutList: [exercise("Curl"), exercise("Dip")] } },
  },
});

beforeEach(() => {
  jest.resetAllMocks();
  clearUser();
  localStorage.clear();
  localStorage.setItem("USER_EMAIL", "a@b.co");
  queries.findUserByEmail.mockImplementation(async () => makeRow());
  queries.writeDetails.mockResolvedValue();
  queries.removeDetails.mockResolvedValue();
});

describe("cleanNumber", () => {
  test.each([
    ["05", "5"],
    ["", "0"],
    ["000", "0"],
    ["0.5", "0.5"],
    ["22.", "22."],
    ["2,5", "2.5"],
    ["1.2.3", "1.23"],
    ["-8kg", "8"],
  ])("%s becomes %s", (input, expected) => {
    expect(cleanNumber(input)).toBe(expected);
  });
});

test("pickSplitForDay prefers a split with exercises that day", () => {
  const details = { A: { Monday: {} }, B: { Monday: { workoutList: [{}] } } };
  expect(pickSplitForDay(details, "Monday")).toBe("B");
  expect(pickSplitForDay(details, "Friday")).toBe("A");
  expect(pickSplitForDay({}, "Friday")).toBe("");
});

test("today's chosen split wins until it is deleted or the day changes", () => {
  const details = { A: { [today]: { workoutList: [{}] } }, B: {} };
  expect(getTodaySplit(details)).toBe("A");
  chooseTodaySplit("B");
  expect(getTodaySplit(details)).toBe("B");
  expect(getTodaySplit({ A: details.A })).toBe("A");
  localStorage.setItem(
    "TODAY_SPLIT",
    JSON.stringify({ date: "2020-01-01", split: "B" })
  );
  expect(getTodaySplit(details)).toBe("A");
});

test("links must be web addresses", () => {
  expect(normalizeUrl(" youtu.be/abc ")).toBe("https://youtu.be/abc");
  ["", "squat form", "squat", "javascript:alert(1)", "data:text/html,x"].forEach(
    (text) => expect(normalizeUrl(text)).toBe("")
  );
  expect(
    getLinks({ links: [{ url: "" }, { url: "https://www.youtube.com/watch?v=1" }] })
  ).toEqual([
    { url: "https://www.youtube.com/watch?v=1", site: "youtube.com" },
  ]);
  expect(getLinks({})).toEqual([]);
});

test("the theme colour is remembered, and a bad value falls back to the izorb theme", () => {
  expect(DEFAULT_COLOR).toBe("izorb");
  localStorage.setItem("THEME_COLOR", "blue"); // saved before the rebrand
  expect(getSavedColor()).toBe(DEFAULT_COLOR);
  saveColor("mint");
  expect(getSavedColor()).toBe("mint");
  saveColor("constructor");
  expect(getSavedColor()).toBe(DEFAULT_COLOR);
});

test.each(Object.keys(THEME_COLORS))("%s theme is readable", (color) => {
  const { palette } = createAppTheme(THEME_COLORS[color]);
  const { primary, background, text } = palette;
  [
    [primary.main, background.paper],
    [primary.contrastText, primary.main],
    [text.secondary, background.paper],
  ].forEach((pair) =>
    expect(getContrastRatio(...pair)).toBeGreaterThanOrEqual(4.5)
  );
});

describe("user service", () => {
  test("shares one read between callers and never caches the password", async () => {
    const [user] = await Promise.all([getUser(), getUser()]);
    await getUser();
    expect(queries.findUserByEmail).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(user)).not.toContain("password1");
  });

  test("authenticate rejects a wrong password", async () => {
    expect(await authenticate("a@b.co", "nope")).toBeNull();
    expect(await authenticate("a@b.co", "password1")).toEqual({
      name: "A",
      email: "a@b.co",
    });
  });

  test("registerUser refuses a duplicate email", async () => {
    expect(await registerUser({ email: "a@b.co" })).toBe(false);
    expect(queries.createUser).not.toHaveBeenCalled();
  });

  test("saving and deleting splits touch only that split", async () => {
    await saveSplit("Legs", { splitName: "Legs" });
    expect(queries.writeDetails).toHaveBeenCalledWith("u1", ["Legs"], {
      splitName: "Legs",
    });
    await deleteSplit("Arms v1.5");
    expect(queries.removeDetails).toHaveBeenCalledWith("u1", ["Arms v1.5"]);
    expect(Object.keys((await getUser()).details)).toEqual(["Legs"]);
  });
});

describe("workout logging", () => {
  const setup = async () => {
    const hook = renderHook(() => useTodaysWokout());
    await waitFor(() => expect(hook.result.current.exercise).toBeTruthy());
    return hook;
  };

  test("saves only the edited day and keeps unknown fields", async () => {
    const { result } = await setup();
    await act(() => result.current.handleUpdate());
    expect(queries.writeDetails).not.toHaveBeenCalled();

    act(() => result.current.setSelectedIndex(1));
    act(() => result.current.repsOnChange(1, "012"));
    await act(() => result.current.handleUpdate());

    expect(queries.writeDetails).toHaveBeenCalledTimes(1);
    const [id, path, value] = queries.writeDetails.mock.calls[0];
    expect([id, path]).toEqual(["u1", ["Arms v1.5", today]]);
    expect(value.workoutList[0]).toEqual(exercise("Curl"));
    expect(value.workoutList[1]).toEqual({
      ...exercise("Dip"),
      reps: { set1Reps: "12" },
    });
    expect(result.current.saveStatus).toBe("saved");
  });

  test("saves links straight away without touching other exercises", async () => {
    const { result } = await setup();
    const links = [{ url: "https://youtu.be/abc" }];
    await act(async () => result.current.linksOnChange(links));
    const { workoutList } = queries.writeDetails.mock.calls[0][2];
    expect(workoutList).toEqual([
      { ...exercise("Curl"), links },
      exercise("Dip"),
    ]);
  });

  test("keeps a failed edit so it can be retried", async () => {
    const { result } = await setup();
    jest.spyOn(console, "error").mockImplementation(() => {});
    queries.writeDetails.mockRejectedValueOnce(new Error("offline"));
    act(() => result.current.weightsOnChange(1, "40"));
    await act(() => result.current.handleUpdate());
    expect(result.current.saveStatus).toBe("error");
    await act(() => result.current.handleUpdate());
    expect(result.current.saveStatus).toBe("saved");
    expect(queries.writeDetails).toHaveBeenCalledTimes(2);
  });

  test("saves a pending edit when the screen closes", async () => {
    const { result, unmount } = await setup();
    act(() => result.current.notesOnChange("slow"));
    unmount();
    await waitFor(() => expect(queries.writeDetails).toHaveBeenCalledTimes(1));
  });
});

test("the top bar follows the visible area when the keyboard opens", () => {
  const viewport = Object.assign(new EventTarget(), { offsetTop: 0, scale: 1 });
  window.visualViewport = viewport;
  const move = (values) => {
    Object.assign(viewport, values);
    viewport.dispatchEvent(new Event("scroll"));
  };
  const { unmount } = render(<PageHeader>Workout</PageHeader>);
  const bar = screen.getByRole("banner");

  move({ offsetTop: 180 });
  expect(bar.style.transform).toBe("translateY(180px)");
  move({ offsetTop: 0 });
  expect(bar.style.transform).toBe("");
  move({ offsetTop: 90, scale: 2 }); // pinch zoom, not the keyboard
  expect(bar.style.transform).toBe("");

  unmount();
  expect(() => move({ offsetTop: 50, scale: 1 })).not.toThrow();
  delete window.visualViewport;
});
