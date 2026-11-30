   
                                                                  
                                                                   
                                                                                  
   

export const getPrintAgentConnectionState = () => ({
  consecutiveFailures: 0,
  connectionBlocked: false,
  maxFailures: 0,
});

export const resetPrintAgentConnection = (): void => {};

export const finishPrintAgentManualRefresh = (): void => {};

export const isPrintAgentBlockedError = (error: unknown): boolean =>
  error instanceof Error &&
  /PRINT_AGENT_(BLOCKED|RETRIES_EXHAUSTED)/.test(`${error.name} ${error.message}`);
