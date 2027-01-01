/*
 * Local ESLint rules that enforce the project rules in CLAUDE.md:
 * logical CSS only, design tokens instead of hex or raw grey steps, no
 * hardcoded user-facing strings in JSX, and server actions called through
 * reachServer.
 */

// --- Logical CSS ------------------------------------------------------------

const PHYSICAL = [
  [/^(ml|mr)-/, "ms-* / me-*"],
  [/^(pl|pr)-/, "ps-* / pe-*"],
  [/^(left|right)-/, "start-* / end-*"],
  [/^text-(left|right)$/, "text-start / text-end"],
  [/^border-(l|r)(-|$)/, "border-s / border-e"],
  [/^rounded-(l|r|tl|tr|bl|br)(-|$)/, "rounded-s-* / rounded-e-* (or rounded-ss/se/es/ee)"],
  [/^scroll-(ml|mr|pl|pr)-/, "scroll-ms/me/ps/pe-*"],
];

/** The utility a class token names, without variants (md:, hover:), ! or -. */
function utility(token) {
  return token.slice(token.lastIndexOf(":") + 1).replace(/^!/, "").replace(/^-/, "");
}

/** Every physical utility in a class string. */
function physicalIn(text) {
  const hits = [];
  for (const token of text.split(/\s+/)) {
    if (!token) continue;
    const u = utility(token);
    const rule = PHYSICAL.find(([re]) => re.test(u));
    if (rule) hits.push({ token, use: rule[1] });
  }
  return hits;
}

const isClassAttribute = (name) => name === "className" || /ClassName$/.test(name);
const CLASS_HELPERS = new Set(["cx", "clsx", "classNames", "cn"]);

/** Every string literal and template chunk under a node. */
function* strings(node) {
  if (!node || typeof node !== "object") return;
  if (node.type === "Literal" && typeof node.value === "string") {
    yield { node, text: node.value };
    return;
  }
  if (node.type === "TemplateElement") {
    yield { node, text: node.value.cooked ?? node.value.raw };
    return;
  }
  for (const [key, value] of Object.entries(node)) {
    if (key === "parent" || key === "loc" || key === "range") continue;
    if (Array.isArray(value)) for (const v of value) yield* strings(v);
    else if (value && typeof value.type === "string") yield* strings(value);
  }
}

const logicalCss = {
  meta: {
    type: "problem",
    docs: { description: "Use logical Tailwind utilities so layouts work right to left." },
    messages: { physical: "'{{token}}' is a physical utility. Use {{use}} (CLAUDE.md: logical CSS only)." },
    schema: [],
  },
  create(context) {
    // cx() inside className is reached from both visitors; report it once.
    const seen = new Set();
    const check = (root) => {
      for (const { node, text } of strings(root)) {
        if (seen.has(node)) continue;
        seen.add(node);
        for (const hit of physicalIn(text)) context.report({ node, messageId: "physical", data: hit });
      }
    };
    return {
      JSXAttribute(node) {
        if (node.name.type === "JSXIdentifier" && isClassAttribute(node.name.name)) check(node.value);
      },
      CallExpression(node) {
        if (node.callee.type === "Identifier" && CLASS_HELPERS.has(node.callee.name)) check(node.arguments);
      },
    };
  },
};

// --- Design tokens ----------------------------------------------------------

const HEX = /(^|[^\w&])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/;
const RAW_GREY = /\bgr[ae]y-\d+/;

/** Strings that are links or ids, where "#add" is a fragment, not a colour. */
const LINK_ATTRIBUTES = new Set(["href", "id", "htmlFor", "aria-controls", "aria-describedby", "aria-labelledby"]);
const isLinkAttribute = (node) =>
  node.parent?.type === "JSXAttribute" && LINK_ATTRIBUTES.has(node.parent.name.name);

function stringRule(description, message, test, { skip = () => false } = {}) {
  return {
    meta: { type: "problem", docs: { description }, messages: { found: message }, schema: [] },
    create(context) {
      const check = (node, text) => {
        if (skip(node)) return;
        const m = test(text);
        if (m) context.report({ node, messageId: "found", data: { match: m } });
      };
      return {
        Literal(node) {
          if (typeof node.value === "string") check(node, node.value);
        },
        TemplateElement(node) {
          check(node, node.value.cooked ?? node.value.raw);
        },
      };
    },
  };
}

const noHexColors = stringRule(
  "Colours come from design tokens, never hex values.",
  "Hex colour '{{match}}'. Use a semantic token (CLAUDE.md: design system).",
  (text) => {
    const m = HEX.exec(text);
    return m ? `#${m[2]}` : null;
  },
  { skip: isLinkAttribute },
);

const noRawGrey = stringRule(
  "Components use semantic tokens, not the raw grey-* steps.",
  "Raw step '{{match}}'. Use a semantic token such as ink, line or surface (CLAUDE.md: design system).",
  (text) => RAW_GREY.exec(text)?.[0] ?? null,
);

// --- No hardcoded user-facing strings ----------------------------------------

/** Words need translating; punctuation, numbers and symbols on their own don't. */
const hasWords = (text) => /\p{L}/u.test(text);

const USER_FACING_PROPS = new Set([
  "alt",
  "title",
  "placeholder",
  "aria-label",
  "aria-description",
  "aria-placeholder",
  "aria-roledescription",
  "aria-valuetext",
]);

const noJsxStrings = {
  meta: {
    type: "problem",
    docs: { description: "User-facing text comes from the message files, not JSX." },
    messages: {
      text: "Hardcoded text '{{text}}'. Put it in src/i18n/messages/en.json and read it with useTranslations (CLAUDE.md: i18n).",
      prop: "Hardcoded {{prop}} '{{text}}'. Put it in src/i18n/messages/en.json and read it with useTranslations (CLAUDE.md: i18n).",
    },
    schema: [],
  },
  create(context) {
    const short = (s) => (s.trim().length > 40 ? `${s.trim().slice(0, 40)}…` : s.trim());
    const isJsxChild = (node) => node.parent?.type === "JSXElement" || node.parent?.type === "JSXFragment";
    return {
      JSXText(node) {
        if (hasWords(node.value)) context.report({ node, messageId: "text", data: { text: short(node.value) } });
      },
      JSXExpressionContainer(node) {
        const e = node.expression;
        if (!isJsxChild(node)) return;
        if (e.type === "Literal" && typeof e.value === "string" && hasWords(e.value)) {
          context.report({ node, messageId: "text", data: { text: short(e.value) } });
        }
        if (e.type === "TemplateLiteral" && e.quasis.some((q) => hasWords(q.value.cooked ?? ""))) {
          context.report({ node, messageId: "text", data: { text: short(e.quasis.map((q) => q.value.raw).join("…")) } });
        }
      },
      JSXAttribute(node) {
        if (node.name.type !== "JSXIdentifier" || !USER_FACING_PROPS.has(node.name.name)) return;
        const v = node.value?.type === "JSXExpressionContainer" ? node.value.expression : node.value;
        if (v?.type === "Literal" && typeof v.value === "string" && hasWords(v.value)) {
          context.report({ node, messageId: "prop", data: { prop: node.name.name, text: short(v.value) } });
        }
      },
    };
  },
};

// --- Server actions that can't reach the server ------------------------------

const ACTIONS = /^@\/server\/actions\//;

const reachServer = {
  meta: {
    type: "problem",
    docs: { description: "A server action called from the browser throws when the request fails, so it goes through reachServer." },
    messages: { bare: "'{{name}}' throws when it can't reach the server. Call it as reachServer({{name}}(…)) from @/lib/actionResult." },
    schema: [],
  },
  create(context) {
    const isReached = (call) =>
      call?.type === "CallExpression" && call.callee.type === "Identifier" && call.callee.name === "reachServer";
    return {
      ImportDeclaration(node) {
        if (!ACTIONS.test(node.source.value) || node.importKind === "type") return;
        for (const variable of context.sourceCode.getDeclaredVariables(node)) {
          for (const { identifier } of variable.references) {
            const call = identifier.parent;
            // Types only, such as an error type or typeof someAction.
            if (call.type === "TSTypeReference" || call.type === "TSTypeQuery") continue;
            const called = call.type === "CallExpression" && call.callee === identifier;
            if (!called || !isReached(call.parent)) context.report({ node: identifier, messageId: "bare", data: { name: variable.name } });
          }
        }
      },
    };
  },
};

const plugin = {
  meta: { name: "eslint-plugin-tare" },
  rules: {
    "logical-css": logicalCss,
    "no-hex-colors": noHexColors,
    "no-raw-grey": noRawGrey,
    "no-jsx-strings": noJsxStrings,
    "reach-server": reachServer,
  },
};

export default plugin;
