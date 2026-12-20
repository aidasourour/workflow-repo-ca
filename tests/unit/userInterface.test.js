import { isActivePath } from "../../js/utils/userInterface.js";

describe("isActivePath", () => {
  it("returns true when paths match exactly", () => {
    expect(isActivePath("/login", "/login")).toBe(true);
  });

  it("returns true for the root path", () => {
    expect(isActivePath("/", "/")).toBe(true);
  });

  it("returns true for the root index page", () => {
    expect(isActivePath("/", "/index.html")).toBe(true);
  });

  it("returns true when the current path includes the href", () => {
    expect(isActivePath("/venue", "/venue/details")).toBe(true);
  });

  it("returns false when paths do not match", () => {
    expect(isActivePath("/login", "/register")).toBe(false);
  });
});
