import { Fragment } from "react";
import { CircleCheckIcon, CircleXIcon, FlaskConicalIcon } from "lucide-react";

import { CodeBlock, CodeBlockContent } from "@/components/ui/code-block";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
import {
  readNumber,
  readRecords,
  readStatus,
  readString,
  statusIcon,
  traceStatus,
  type DataRecord,
} from "./utils";

export function TestResultsElement({ data }: { data: DataRecord }) {
  const suites = readRecords(data.suites);
  const passed = readNumber(data.passed);
  const failed = readNumber(data.failed);
  const total = passed + failed + readNumber(data.skipped);

  return (
    <Trace>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine status={failed ? "error" : undefined}>
            <TraceIcon>
              <FlaskConicalIcon />
            </TraceIcon>
            <TraceTitle>
              {readString(data.title, `Ran ${total} tests, ${failed} failed`)}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent keepMounted>
          <Trace>
            {suites.map((suite, suiteIndex) => {
              const tests = readRecords(suite.tests);
              const suiteFailed = tests.some((test) => {
                const status = readStatus(test.status);
                return status === "failed" || status === "error";
              });
              return (
                <TraceCollapsible key={readString(suite.id, `${suiteIndex}`)}>
                  <TraceCollapsibleTrigger>
                    <TraceLine status={suiteFailed ? "error" : undefined}>
                      <TraceIcon>
                        {suiteFailed ? <CircleXIcon /> : <CircleCheckIcon />}
                      </TraceIcon>
                      <TraceTitle>
                        {readString(suite.name, "Test suite")}, {tests.length} tests
                      </TraceTitle>
                    </TraceLine>
                  </TraceCollapsibleTrigger>
                  <TraceCollapsibleContent>
                    <Trace>
                      {tests.map((test, testIndex) => {
                        const status = readStatus(test.status);
                        const error = readString(test.error);
                        return (
                          <Fragment key={readString(test.id, `${testIndex}`)}>
                            <TraceLine status={traceStatus(status)}>
                              <TraceIcon>{statusIcon(status)}</TraceIcon>
                              <TraceTitle>{readString(test.name, "Test")}</TraceTitle>
                            </TraceLine>
                            {error ? (
                              <CodeBlock size="sm" variant="destructive">
                                <CodeBlockContent wrap>{error}</CodeBlockContent>
                              </CodeBlock>
                            ) : null}
                          </Fragment>
                        );
                      })}
                    </Trace>
                  </TraceCollapsibleContent>
                </TraceCollapsible>
              );
            })}
          </Trace>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
