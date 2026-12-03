"""Porting aid: convert a line range of an original oveeq-web HTML page to JSX.

    python3 -I scripts/html-to-jsx.py ../index.html <start_line> <end_line>   (1-based, inclusive)

Prints JSX to stdout, to be pasted into a component (then formatted).
- class -> className, style strings -> objects, SVG attribute/tag casing restored
- internal *.html links -> <Link href={`/${locale}/...`}>
- asset paths "assets/..." -> "/assets/..."
- .reveal elements get `hidden` pre-applied (the original script adds it before first paint)
- whitespace that HTML would render between inline elements is kept as {" "}
"""
import sys, re, json
from html.parser import HTMLParser

WS = " \t\n\r\f"  # HTML whitespace (NOT \xa0 / &nbsp;)
SVG_TAGS = {t.lower(): t for t in ["linearGradient", "radialGradient", "clipPath", "feGaussianBlur", "feOffset",
            "feMerge", "feMergeNode", "feColorMatrix", "feBlend", "feFlood", "feComposite", "foreignObject", "textPath"]}
ATTR_MAP = {
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex", "readonly": "readOnly", "maxlength": "maxLength",
    "minlength": "minLength", "autocomplete": "autoComplete", "autofocus": "autoFocus", "novalidate": "noValidate",
    "srcset": "srcSet", "crossorigin": "crossOrigin", "referrerpolicy": "referrerPolicy", "fetchpriority": "fetchPriority",
    "colspan": "colSpan", "rowspan": "rowSpan", "enctype": "encType", "viewbox": "viewBox",
    "preserveaspectratio": "preserveAspectRatio", "gradientunits": "gradientUnits",
    "gradienttransform": "gradientTransform", "patternunits": "patternUnits", "stddeviation": "stdDeviation",
    "xlink:href": "xlinkHref", "xmlns:xlink": "xmlnsXlink", "xml:space": "xmlSpace", "inputmode": "inputMode",
}
BOOL = {"open", "disabled", "required", "hidden", "novalidate", "autofocus", "checked", "selected", "multiple", "readonly"}
VOID = {"br", "img", "input", "hr", "meta", "link", "source", "area", "col", "wbr"}
BLOCK = {"div", "section", "ul", "ol", "li", "p", "h1", "h2", "h3", "h4", "h5", "h6", "nav", "footer", "header",
         "details", "summary", "form", "table", "tr", "td", "th", "tbody", "thead", "main", "aside", "article",
         "path", "rect", "circle", "g", "defs", "select", "option", "textarea", "fieldset"}


def camel(name):
    if name.startswith(("data-", "aria-")):
        return name
    if name in ATTR_MAP:
        return ATTR_MAP[name]
    if "-" in name or ":" in name:
        parts = re.split(r"[-:]", name)
        return parts[0] + "".join(p[:1].upper() + p[1:] for p in parts[1:])
    return name


def style_obj(s):
    items = []
    for decl in s.split(";"):
        if ":" not in decl:
            continue
        k, v = (x.strip() for x in decl.split(":", 1))
        if k.startswith("--"):
            key = json.dumps(k)
        else:
            if k.startswith("-webkit-"):
                k = "Webkit-" + k[8:]
            key = re.sub(r"-([a-zA-Z])", lambda m: m.group(1).upper(), k)
        items.append(f"{key}: {json.dumps(v)}")
    return "{{ " + ", ".join(items) + " }}"


def esc_text(t):
    return (t.replace("&", "&amp;").replace("{", "&#123;").replace("}", "&#125;").replace("<", "&lt;")
             .replace(">", "&gt;").replace("'", "&apos;").replace('"', "&quot;").replace("\xa0", "&nbsp;"))


def href_expr(v):
    m = re.match(r"^([a-z0-9-]+)\.html(#.*)?$", v)
    if not m:
        return None
    page, hash_ = m.group(1), m.group(2) or ""
    path = "" if page == "index" else "/" + page
    return "{`/${locale}" + path + hash_ + "`}"


class Node:
    def __init__(self, tag, attrs=None):
        self.tag, self.attrs, self.children = tag, attrs or [], []


class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node(None)
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs)
        self.stack[-1].children.append(n)
        if tag not in VOID:
            self.stack.append(n)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Node(tag, attrs))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, d):
        self.stack[-1].children.append(d)

    def handle_comment(self, d):
        self.stack[-1].children.append(("comment", d))


def render_attrs(n):
    out, uses_link = [], False
    for k, v in n.attrs:
        if k == "class" and v and re.search(r"(^|\s)reveal(\s|$)", v):
            v = v + " hidden"
        name = camel(k)
        if v is None:
            out.append(name if k in BOOL else f'{name}=""')
            continue
        if k in ("src", "href") and v.startswith("assets/"):
            v = "/" + v
        if k == "style":
            out.append(f"style={style_obj(v)}")
            continue
        if n.tag == "a" and k == "href":
            e = href_expr(v)
            if e:
                out.append(f"href={e}")
                uses_link = True
                continue
        if '"' in v or "{" in v:
            out.append(f"{name}={{{json.dumps(v)}}}")
        else:
            out.append(f'{name}="{v}"')
    return out, uses_link


def is_inline(x):
    return isinstance(x, str) or (isinstance(x, Node) and x.tag not in BLOCK)


def render(n):
    pieces = []
    kids = n.children
    for i, c in enumerate(kids):
        prev = kids[i - 1] if i > 0 else None
        nxt = kids[i + 1] if i + 1 < len(kids) else None
        if isinstance(c, tuple):
            pieces.append("{/* " + c[1].strip() + " */}")
            continue
        if isinstance(c, str):
            if not c.strip(WS):
                if "\n" not in c:
                    pieces.append(c if (prev is not None and nxt is not None) else "")
                elif prev is not None and nxt is not None and (is_inline(prev) or is_inline(nxt)):
                    pieces.append('{" "}\n')  # JSX would drop it, HTML renders a space
                else:
                    pieces.append("\n")
                continue
            lead = c[: len(c) - len(c.lstrip(WS))]
            trail = c[len(c.rstrip(WS)):]
            body = re.sub(r"[ \t\n\r\f]+", " ", c.strip(WS))
            s = ""
            if lead and prev is not None:
                s += '{" "}' if "\n" in lead else " "
            s += esc_text(body)
            if trail and nxt is not None:
                s += '{" "}' if "\n" in trail else " "
            pieces.append(s)
            continue
        attrs, uses_link = render_attrs(c)
        t = "Link" if uses_link else SVG_TAGS.get(c.tag, c.tag)
        open_ = "<" + t + ("" if not attrs else " " + " ".join(attrs))
        if c.tag in VOID or not c.children:
            pieces.append(open_ + " />")
        else:
            pieces.append(open_ + ">" + render(c) + "</" + t + ">")
    return "".join(pieces)


if __name__ == "__main__":
    lines = open(sys.argv[1], encoding="utf-8").read().split("\n")
    a, b = int(sys.argv[2]), int(sys.argv[3])
    p = Parser()
    p.feed("\n".join(lines[a - 1:b]))
    print(render(p.root))
