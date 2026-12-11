import { useState } from "react";
import { CheckCircleIcon, XCircleIcon } from "lucide-react";

function OutputPanel({ output, testcases = [], isRunning }) {
  const [activeCase, setActiveCase] = useState(0);

  const currentTestcase = testcases[activeCase];

  return (
    <div className="h-full flex flex-col bg-base-100 border-t border-base-300">
      {/* HEADER */}
      <div className="px-4 py-2 border-b border-base-300 flex items-center gap-4">
        <h2 className="font-semibold text-sm">Testcase</h2>

        {/* STATUS */}
        {isRunning && (
          <span className="loading loading-spinner loading-sm text-primary"></span>
        )}

        {output?.success && (
          <CheckCircleIcon className="size-4 text-success" />
        )}

        {output && !output.success && (
          <XCircleIcon className="size-4 text-error" />
        )}
      </div>

      {/* TABS */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-base-300 bg-base-200">
        {testcases.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveCase(index)}
            className={`px-4 py-1 rounded-lg text-sm font-medium transition ${
              activeCase === index
                ? "bg-base-100 border border-base-300"
                : "text-base-content/60 hover:text-base-content"
            }`}
          >
            Case {index + 1}
          </button>
        ))}
      </div>

      {/* BODY */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* INPUT SECTION */}
        {currentTestcase && (
          <div>
            <p className="text-sm font-semibold mb-2 text-base-content/70">
              Input:
            </p>

            <pre className="bg-base-200 rounded-lg p-4 font-mono text-sm border border-base-300 whitespace-pre-wrap break-words">
              {currentTestcase.input}
            </pre>
          </div>
        )}

        {/* OUTPUT SECTION */}
        <div>
          <p className="text-sm font-semibold mb-2 text-base-content/70">
            Output:
          </p>

          {output === null ? (
            <p className="text-base-content/50 text-sm">
              Run your code to see output...
            </p>
          ) : output.success ? (
            <pre className="bg-base-200 rounded-lg p-4 font-mono text-sm border border-base-300 text-success whitespace-pre-wrap break-words">
              {output.output}
            </pre>
          ) : (
            <div className="space-y-2">
              {output.output && (
                <pre className="bg-base-200 rounded-lg p-4 font-mono text-sm border border-base-300 whitespace-pre-wrap break-words">
                  {output.output}
                </pre>
              )}
              <pre className="bg-base-200 rounded-lg p-4 font-mono text-sm border border-base-300 text-error whitespace-pre-wrap break-words">
                {output.error}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OutputPanel;
