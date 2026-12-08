/* WebMCP tools for in-browser AI agents (ADR 0100).
 *
 * Draft API: document.modelContext.registerTool(). Today it exists only in
 * Chrome behind chrome://flags/#enable-webmcp-testing, so for every other
 * visitor this file is a no-op. It never touches the DOM, never throws, and
 * carries no data of its own: the profile comes from the page's JSON-LD and
 * the project list from /llms.txt, so the facts keep a single source.
 * All tools are read-only.
 */
(function () {
	'use strict';
	try {
		var mc = document.modelContext || (typeof navigator !== 'undefined' && navigator.modelContext);
		if (!mc || typeof mc.registerTool !== 'function') return;

		var SITE = 'https://velesnitski.github.io/';

		function person() {
			var nodes = document.querySelectorAll('script[type="application/ld+json"]');
			for (var i = 0; i < nodes.length; i++) {
				try {
					var graph = (JSON.parse(nodes[i].textContent) || {})['@graph'] || [];
					for (var j = 0; j < graph.length; j++) if (graph[j]['@type'] === 'Person') return graph[j];
				} catch (e) { /* malformed block: try the next one */ }
			}
			return null;
		}

		// llms.txt -> { "open source": [{name, url, note}], ... }; fetched once, on first use
		var llms = null;
		function sections() {
			if (!llms) {
				llms = fetch('/llms.txt', { credentials: 'omit' })   // same origin: the site is served from the root
					.then(function (r) { if (!r.ok) throw new Error('llms.txt ' + r.status); return r.text(); })
					.then(function (text) {
						var out = {}, cur = null, link = /^- \[([^\]]+)\]\(([^)]+)\)(?::\s*(.*))?$/;
						text.split('\n').forEach(function (line) {
							var h = /^## (.+)$/.exec(line), m;
							if (h) { cur = out[h[1].trim().toLowerCase()] = []; return; }
							if (cur && (m = link.exec(line.trim()))) cur.push({ name: m[1], url: m[2], note: m[3] || '' });
						});
						return out;
					})
					.catch(function (e) { llms = null; throw e; });   // a failed fetch may be retried
			}
			return llms;
		}

		var tools = [
			{
				name: 'get-profile',
				title: 'Get profile',
				description: 'Who Alex Velesnitski is: role, summary, skills and languages.',
				annotations: { readOnlyHint: true },
				inputSchema: { type: 'object', properties: {} },
				execute: function () {
					var p = person();
					if (!p) return Promise.resolve({ error: 'profile data not found on this page', see: SITE + 'llms.txt' });
					return Promise.resolve({
						name: p.name, jobTitle: p.jobTitle, summary: p.description,
						skills: p.knowsAbout || [], languages: p.knowsLanguage || [],
						url: p.url, more: SITE + 'llms-full.txt'
					});
				}
			},
			{
				name: 'list-projects',
				title: 'List open-source projects',
				description: "List Alex Velesnitski's open-source projects, optionally filtered by keyword.",
				annotations: { readOnlyHint: true },
				inputSchema: {
					type: 'object',
					properties: { query: { type: 'string', description: 'Optional keyword, e.g. "rust" or "mcp".' } }
				},
				execute: function (input) {
					var q = String((input && input.query) || '').trim().toLowerCase();
					return sections().then(function (s) {
						var all = s['open source'] || [];
						var hit = q ? all.filter(function (x) { return (x.name + ' ' + x.note).toLowerCase().indexOf(q) !== -1; }) : all;
						return { count: hit.length, projects: hit };
					});
				}
			},
			{
				name: 'get-contact',
				title: 'Get contact links',
				description: 'Public contact details for Alex Velesnitski: email and profile links.',
				annotations: { readOnlyHint: true },
				inputSchema: { type: 'object', properties: {} },
				execute: function () {
					var p = person();
					if (!p) return Promise.resolve({ error: 'contact data not found on this page', see: SITE + 'llms.txt' });
					return Promise.resolve({ email: String(p.email || '').replace(/^mailto:/, ''), profiles: p.sameAs || [] });
				}
			}
		];

		tools.forEach(function (tool) {
			try {
				var done = mc.registerTool(tool);
				if (done && typeof done.catch === 'function') done.catch(function () { /* draft API: a rejection is not our visitor's problem */ });
			} catch (e) { /* same */ }
		});
	} catch (e) { /* never let an experimental API surface an error on the page */ }
})();
