import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { CodeEditor } from "@/components/editor/CodeEditor";

describe("CodeEditor", () => {
  it("calls onChange when textarea value changes", () => {
    const handleChange = jest.fn();
    const handleLanguageChange = jest.fn();

    render(
      <CodeEditor
        value="initial"
        onChange={handleChange}
        language="javascript"
        onLanguageChange={handleLanguageChange}
      />,
    );

    const textarea = screen.getByPlaceholderText(
      "// Paste or type your code here",
    ) as HTMLTextAreaElement;

    fireEvent.change(textarea, { target: { value: "new code" } });

    expect(handleChange).toHaveBeenCalledWith("new code");
  });

  it("calls onLanguageChange when a new language is selected", () => {
    const handleChange = jest.fn();
    const handleLanguageChange = jest.fn();

    render(
      <CodeEditor
        value=""
        onChange={handleChange}
        language="javascript"
        onLanguageChange={handleLanguageChange}
      />,
    );

    const select = screen.getByRole("combobox") as HTMLSelectElement;

    fireEvent.change(select, { target: { value: "typescript" } });

    expect(handleLanguageChange).toHaveBeenCalledWith("typescript");
  });

  it("shows preview when there is code (without crashing)", () => {
    const handleChange = jest.fn();
    const handleLanguageChange = jest.fn();

    // Note: In tests we don't assert on the inner content of the syntax
    // highlighter, just that rendering with a non-empty value does not throw
    // and the preview label is present.
    render(
      <CodeEditor
        value={"console.log('hello');"}
        onChange={handleChange}
        language="javascript"
        onLanguageChange={handleLanguageChange}
      />,
    );

    expect(screen.getByText(/preview/i)).toBeInTheDocument();
  });
});


