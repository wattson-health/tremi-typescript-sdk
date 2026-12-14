import { TremiApiClient } from "@wattson-health/tremi-sdk";

export function watchRuns(tremi: TremiApiClient, openRunId: string) {
  let listRequest = 0;
  let runRequest = 0;

  async function refreshList() {
    const request = ++listRequest;
    const page = await tremi.runs.list({ limit: 25 });
    if (request === listRequest) console.log(page.results);
  }

  async function refreshRun() {
    const request = ++runRequest;
    const run = await tremi.runs.retrieve({ run_id: openRunId });
    if (request === runRequest) console.log(run);
  }

  async function refreshVisible() {
    await Promise.all([refreshList(), refreshRun()]);
  }

  const unsubscribe = tremi.events.onEvent(
    (event) => {
      if (event.resource !== "runs") return;
      if (event.id === undefined || event.id === openRunId)
        return refreshVisible();
      return refreshList();
    },
    { onReady: refreshVisible, onError: console.error },
  );

  return () => {
    ++listRequest;
    ++runRequest;
    unsubscribe();
  };
}
