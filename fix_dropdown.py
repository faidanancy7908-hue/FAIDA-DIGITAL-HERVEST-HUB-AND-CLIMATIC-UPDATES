"""Wrap the dropdown block in the missing glass-panel div."""

path = r'c:\Users\Personal\Desktop\projec\DIGITAL CLIMATE RESPONSES\src\App.jsx'
content = open(path, 'r', encoding='utf-8').read()

OLD_COMMENT = """{/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                  FARMER PAGE \u2014 KEY OPERATIONS DROPDOWN
              \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">"""

NEW_WRAPPED = """<div className="glass-panel p-4 border-l-4 border-l-emerald-500">
                {/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                    FARMER HUB \u2014 KEY OPERATIONS DROPDOWN
                \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">"""

# Also need to close the glass-panel div after the pill buttons
OLD_END = """                </div>
              </div>

              {/* FANCY AI Assistant Section */}"""

NEW_END = """                </div>
              </div>
              </div>

              {/* FANCY AI Assistant Section */}"""

if OLD_COMMENT not in content:
    print("ERROR: OLD_COMMENT not found!")
else:
    content = content.replace(OLD_COMMENT, NEW_WRAPPED, 1)
    if OLD_END not in content:
        print("ERROR: OLD_END not found!")
    else:
        content = content.replace(OLD_END, NEW_END, 1)
        open(path, 'w', encoding='utf-8').write(content)
        print("Done. Lines:", content.count('\n'))
