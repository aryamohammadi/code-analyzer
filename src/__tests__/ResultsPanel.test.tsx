import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { ResultsPanel } from "@/components/results/ResultsPanel";

describe("ResultsPanel", () => {
  it("shows empty state when there is no analysis", () => {
    render(<ResultsPanel analysis={null} loading={false} />);

    expect(screen.getByText(/no analysis yet/i)).toBeInTheDocument();
    expect(
      screen.getByText(/paste some code and run an analysis/i),
    ).toBeInTheDocument();
  });

  it("renders sections when analysis is provided", () => {
    render(
      <ResultsPanel
        loading={false}
        analysis={{
          bugs: "Bug 1 description",
          improvements: "Improvement 1",
          complexity: "Complexity details",
          summary: "Overall summary",
        }}
      />,
    );

    expect(screen.getByText(/^bugs$/i)).toBeInTheDocument();
    expect(screen.getByText(/^improvements$/i)).toBeInTheDocument();
    expect(screen.getByText(/^complexity$/i)).toBeInTheDocument();
    expect(screen.getByText(/^summary$/i)).toBeInTheDocument();
  });
});


