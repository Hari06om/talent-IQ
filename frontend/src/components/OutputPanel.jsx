import { useState } from "react";
import { CheckCircleIcon, XCircleIcon } from "lucide-react";
import { toLines } from "../lib/outputCompare";

const boxClass =
  "bg-base-200 rounded-lg p-4 font-mono text-sm border border-base-300 whitespace-pre-wrap break-words";

function OutputPanel({ output, testcases = [], expectedOutput, isRunning }) {
  const [activeCase, setActiveCase] = useState(0);

  const cases = testcases || [];
  const caseIndex = Math.min(activeCase, Math.max(cases.length - 1, 0));
  const currentTestcase = cases[caseIndex];

  // Programs print one line per test case. When the line count matches,
  // line N belongs to Case N; otherwise (e.g. extra debug prints) we can't
  // tell the cases apart and show the full output instead.
  const rawLines = (output?.output || "").split("\n").filter((line) => line.trim());
  const actualLines = toLines(output?.output);
  const expectedLines = toLines(expectedOutput);
  const canSplit =
    Boolean(output?.success) && cases.length > 0 && actualLines.length === cases.length;

  const casePassed = (index) =>
    canSplit && expectedLines.length === cases.length
      ? actualLines[index] === expectedLines[index]
      : null;

  const renderOutput = () => {
    if (output === null || output === undefined) {
      return <p className="text-base-content/50 text-sm">Run your code to see output...</p>;
    }

    if (!output.success) {
      return (
        <div className="space-y-2">
          {output.output && <pre className={boxClass}>{output.output}</pre>}
          <pre className={`${boxClass} text-error`}>{output.error}</pre>
        </div>
      );
    }

    if (!canSplit) {
      return (
        <div className="space-y-2">
          {cases.length > 0 && (
            <p className="text-xs text-base-content/50">
              Expected {cases.length} output lines (one per case) but got {actualLines.length}, so
              the full output is shown.
            </p>
          )}
          <pre className={boxClass}>{output.output}</pre>
        </div>
      );
    }

    const passed = casePassed(caseIndex);
    return (
      <pre className={`${boxClass} ${passed === false ? "text-error" : "text-success"}`}>
        {rawLines[caseIndex].trim()}
      </pre>
    );
  };

  const expectedForCase = currentTestcase
    ? expectedLines.length === cases.length
      ? expectedLines[caseIndex]
      : currentTestcase.output
    : null;

  return (
    <div className="h-full flex flex-col bg-base-100 border-t border-base-300">
      {/* HEADER */}
      <div className="px-4 py-2 border-b border-base-300 flex items-center gap-4">
        <h2 className="font-semibold text-sm">Testcase</h2>

        {isRunning && <span className="loading loading-spinner loading-sm text-primary"></span>}

        {!isRunning && output?.success && (
          <CheckCircleIcon className="size-4 text-success" />
        )}

        {!isRunning && output && !output.success && (
          <XCircleIcon className="size-4 text-error" />
        )}
      </div>

      {/* TABS */}
      {cases.length > 0 && (
        <div className="flex items-center gap-2 px-4 py-2 border-b border-base-300 bg-base-200">
          {cases.map((_, index) => {
            const passed = casePassed(index);
            return (
              <button
                key={index}
                onClick={() => setActiveCase(index)}
                className={`flex items-center gap-1.5 px-4 py-1 rounded-lg text-sm font-medium transition ${
                  caseIndex === index
                    ? "bg-base-100 border border-base-300"
                    : "text-base-content/60 hover:text-base-content"
                }`}
              >
                {passed === true && <CheckCircleIcon className="size-3.5 text-success" />}
                {passed === false && <XCircleIcon className="size-3.5 text-error" />}
                Case {index + 1}
              </button>
            );
          })}
        </div>
      )}

      {/* BODY */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {currentTestcase && (
          <div>
            <p className="text-sm font-semibold mb-2 text-base-content/70">Input:</p>
            <pre className={boxClass}>{currentTestcase.input}</pre>
          </div>
        )}

        <div>
          <p className="text-sm font-semibold mb-2 text-base-content/70">Output:</p>
          {renderOutput()}
        </div>

        {canSplit && expectedForCase && (
          <div>
            <p className="text-sm font-semibold mb-2 text-base-content/70">Expected:</p>
            <pre className={boxClass}>{expectedForCase}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default OutputPanel;
