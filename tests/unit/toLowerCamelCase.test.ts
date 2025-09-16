import { describe, it, expect } from "vitest";
import { lowercaseFirst } from '../../src/utils/utils';


describe("lowercaseFirst", () => {
  it("should lowercase the first character of a PascalCase word", () => {
    expect(lowercaseFirst("AccommodationPricing")).toBe("accommodationPricing");
    expect(lowercaseFirst("User")).toBe("user");
    expect(lowercaseFirst("TestCase")).toBe("testCase");
  });

  it("should not affect strings that already start with lowercase", () => {
    expect(lowercaseFirst("accommodationPricing")).toBe("accommodationPricing");
    expect(lowercaseFirst("user")).toBe("user");
  });

  it("should handle single-character strings", () => {
    expect(lowercaseFirst("A")).toBe("a");
    expect(lowercaseFirst("a")).toBe("a");
    expect(lowercaseFirst("Z")).toBe("z");
  });

  it("should return empty string if input is empty", () => {
    expect(lowercaseFirst("")).toBe("");
  });

  it("should keep the rest of the string unchanged", () => {
    expect(lowercaseFirst("HelloWORLD")).toBe("helloWORLD");
    expect(lowercaseFirst("JSONParser")).toBe("jSONParser");
  });

  it("should handle strings with numbers", () => {
    expect(lowercaseFirst("User123")).toBe("user123");
    expect(lowercaseFirst("123User")).toBe("123User"); // first char is not a letter
  });

  it("should handle strings with symbols", () => {
    expect(lowercaseFirst("_Private")).toBe("_Private");
    expect(lowercaseFirst("$Dollar")).toBe("$Dollar");
    expect(lowercaseFirst("!Bang")).toBe("!Bang");
  });

  it("should handle unicode characters", () => {
    expect(lowercaseFirst("École")).toBe("école");
    expect(lowercaseFirst("Ångström")).toBe("ångström");
    expect(lowercaseFirst("Ωmega")).toBe("ωmega");
  });

  it("should not throw on whitespace-only strings", () => {
    expect(lowercaseFirst(" ")).toBe(" ");
    expect(lowercaseFirst("\tHello")).toBe("\tHello");
  });
});
