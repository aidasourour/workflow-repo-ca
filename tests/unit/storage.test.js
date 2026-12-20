import { saveUser, getUsername, clearStorage } from "../../js/utils/storage.js";

describe("getUsername", () => {
  beforeEach(() => {
    clearStorage();
  });

  it("returns the name from the stored user object", () => {
    saveUser({
      data: {
        name: "TestUser",
      },
    });

    expect(getUsername()).toBe("TestUser");
  });

  it("returns null when no user exists in storage", () => {
    expect(getUsername()).toBeNull();
  });
});
