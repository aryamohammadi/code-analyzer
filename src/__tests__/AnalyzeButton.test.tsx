import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { AnalyzeButton } from "@/components/ui/AnalyzeButton";

describe("AnalyzeButton", () => {
  it("calls onClick when clicked and not disabled or loading", () => {
    const handleClick = jest.fn();

    render(
      <AnalyzeButton onClick={handleClick} loading={false} disabled={false} />,
    );

    const button = screen.getByRole("button", { name: /analyze code/i });
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("shows loading label when loading", () => {
    const handleClick = jest.fn();

    render(
      <AnalyzeButton onClick={handleClick} loading={true} disabled={false} />,
    );

    expect(screen.getByRole("button", { name: /analyzing…/i })).toBeDisabled();
  });

  it("is disabled when disabled prop is true", () => {
    const handleClick = jest.fn();

    render(
      <AnalyzeButton onClick={handleClick} loading={false} disabled={true} />,
    );

    const button = screen.getByRole("button", { name: /analyze code/i });
    expect(button).toBeDisabled();

    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });
});



