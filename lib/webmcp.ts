/**
 * Declarative WebMCP annotations: AI agents in the browser read toolname and tooldescription
 * on a form to understand what submitting it does. Spread onto <form> elements.
 * Only forms that are safe for an agent to submit on a person's behalf (lead and report requests) are annotated.
 */
export function webmcp(toolname: string, tooldescription: string) {
  return { toolname, tooldescription } as Record<string, string>;
}
