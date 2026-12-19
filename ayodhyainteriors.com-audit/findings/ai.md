# Search crawler access and browser automation

**Live baseline, 18 December 2026** · Lighthouse 13.5.0 · Headless Chrome 159.

The homepage exposes the services, service area and contact actions in ordinary HTML. Its [Agent-UX check](../live-agent-ux.json) scored **100/100** on a narrow heuristic. It found 125 interactive nodes, zero unnamed interactive nodes and zero unlabelled inputs. A separate [keyboard test](../live-interactions.json) found that focus could leave the open mobile menu. Automated checks alone missed that interaction.

## Lighthouse Agentic Browsing

| Tested page | Fraction | Counted passes |
| --- | ---: | --- |
| [Homepage, mobile](../live-agentic-mobile.json) | 3/3 | Accessibility tree, layout stability and llms.txt |
| [Homepage, desktop](../live-agentic-desktop.json) | 3/3 | Accessibility tree, layout stability and llms.txt |
| [Modular kitchen, mobile](../live-agentic-kitchen-mobile.json) | 3/3 | Accessibility tree, layout stability and llms.txt |

No counted audit failed. The three WebMCP checks for form coverage, tool registration and schema validity, plus the agent resource catalog check, were marked inapplicable. They add no points to the denominator. The [hosted check](../live-lighthouse-agentic.json) hit a quota limit, so the table reports CLI results. The [HTTP and markup review](../live-agentic.json) found no critical failures. These measures describe browser access. They cannot predict whether an assistant will mention or recommend the business.

## Access and discovery

| Purpose | Public rules observed at the homepage |
| --- | --- |
| Search | PerplexityBot explicitly allowed. OAI-SearchBot and Claude-SearchBot covered by the permissive default group |
| Training and other uses | GPTBot, ClaudeBot, Google-Extended and Applebot-Extended explicitly allowed. Keep the owner’s current preference unless asked to change it |
| User-triggered browsing | No root restriction for ChatGPT-User, Claude-User, Perplexity-User or Google-Agent. No firewall logs or verified agent requests were available |

The [raw HTML check](../live-render.json) detected static content. The mobile browser rendered the same main heading and canonical as the source. The optional [llms.txt file](https://www.ayodhyainteriors.com/llms.txt) returned 200 and passed Lighthouse’s basic format test, but [35 URLs](../live-llms.json) used the redirecting non-www domain. Keep it synchronized with the published pages. Omit unverifiable operating hours, legal names, physical location claims and service guarantees.

Markdown negotiation served ordinary HTML. The separate Markdown URL, expanded llms file, API and OAuth metadata, agent catalog, A2A card and commerce discovery document were absent. These optional formats have little immediate value for this local enquiry website. The review treated WebMCP, Content-Signal and agent resource discovery as drafts or proposals on 18 December 2026. No training policy changes or automated form submissions were made.

## Priorities

1. **High.** Make the business identity, service area, canonical origin and contact number consistent across visible content, structured data and the summary file. Add real project context when available. [Google’s guidance on AI search visibility](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) emphasizes useful, reliable and accessible content.
2. **High.** Preserve native phone and WhatsApp links. Restore focus when customers close the menu. Make each enquiry handoff clear, provide a fallback, and let the visitor review and send the message.
3. **Low.** Repeat the HTTP and accessibility checks after publication. Review the public service facts against the business owner’s records. If an automated form tool is ever added, retain human confirmation before any send.
