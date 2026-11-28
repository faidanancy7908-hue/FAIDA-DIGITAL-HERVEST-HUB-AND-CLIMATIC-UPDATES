"""Replace Farmer Hub nav details block with a proper dropdown."""

NEW_BLOCK = """{/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
                  FARMER PAGE \u2014 KEY OPERATIONS DROPDOWN
              \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-2xl">\u26a1</span>
                    <div>
                      <h2 className="text-base font-black uppercase tracking-widest text-emerald-700">Key Operations</h2>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Select &amp; jump to any section instantly</p>
                    </div>
                  </div>
                  <div className="relative flex-1">
                    <select
                      defaultValue=""
                      onChange={(e) => {
                        const id = e.target.value;
                        if (!id) return;
                        const el = document.getElementById(id);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        e.target.value = '';
                      }}
                      className="w-full appearance-none bg-white border-2 border-emerald-400 text-slate-800 font-bold text-sm rounded-xl px-4 py-3 pr-10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-md hover:border-emerald-500 transition-all"
                    >
                      <option value="" disabled>\U0001f33f Choose a key operation\u2026</option>
                      <optgroup label="\u2014\u2014 Climate & Soil \u2014\u2014">
                        <option value="weather-section">\U0001f324\ufe0f  Weather & IoT Sensors \u2014 Live climate & soil alerts</option>
                      </optgroup>
                      <optgroup label="\u2014\u2014 Planning & Knowledge \u2014\u2014">
                        <option value="planning-section">\U0001f4c5  Crop Planning Calendar \u2014 Planting & seasonal schedules</option>
                        <option value="guidelines-section">\U0001f4d6  Farmer Guidelines & IPM \u2014 Best practices & pest management</option>
                        <option value="disease-section">\U0001f33f  Crop Disease Guide \u2014 Identify & treat crop diseases</option>
                      </optgroup>
                      <optgroup label="\u2014\u2014 Resources & Tools \u2014\u2014">
                        <option value="resource-center">\U0001f4e6  Resource Center \u2014 Tools, seeds & input requests</option>
                        <option value="tools-section">\U0001f6e0\ufe0f  Smart Farming Tools \u2014 Calculators & spray planners</option>
                      </optgroup>
                      <optgroup label="\u2014\u2014 Market & AI \u2014\u2014">
                        <option value="market-section">\U0001f4c8  Market Prices \u2014 Live commodity prices & trends</option>
                        <option value="magoba-ai-section">\U0001f916  FANCY AI Assistant \u2014 Disease, pest & weather help</option>
                      </optgroup>
                      <optgroup label="\u2014\u2014 My Account \u2014\u2014">
                        <option value="applications-list-farmer">\U0001f4dd  My Applications \u2014 Track your support requests</option>
                      </optgroup>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-emerald-600">
                      <ChevronDown size={18} />
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-slate-200">
                  {[
                    { id: 'weather-section',          icon: '\U0001f324\ufe0f', label: 'IoT Sensors' },
                    { id: 'magoba-ai-section',         icon: '\U0001f916', label: 'FANCY AI' },
                    { id: 'market-section',            icon: '\U0001f4c8', label: 'Market Prices' },
                    { id: 'resource-center',           icon: '\U0001f4e6', label: 'Resources' },
                    { id: 'tools-section',             icon: '\U0001f6e0\ufe0f', label: 'Tools' },
                    { id: 'planning-section',          icon: '\U0001f4c5', label: 'Crop Plan' },
                    { id: 'disease-section',           icon: '\U0001f33f', label: 'Disease Guide' },
                    { id: 'applications-list-farmer',  icon: '\U0001f4dd', label: 'My Applications' },
                  ].map(({ id, icon, label }) => (
                    <button
                      key={id}
                      onClick={() => {
                        const el = document.getElementById(id);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[11px] font-bold hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all shadow-sm"
                    >
                      <span>{icon}</span> {label}
                    </button>
                  ))}
                </div>
              </div>"""

path = r'c:\Users\Personal\Desktop\projec\DIGITAL CLIMATE RESPONSES\src\App.jsx'
content = open(path, 'r', encoding='utf-8').read()

START = '{/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\n                  FARMER PAGE \u2014 QUICK NAVIGATION MENU'
END   = '</details>\n              </div>'

si = content.find(START)
ei = content.find(END, si) + len(END)
assert si != -1 and ei > si, f"Markers not found: si={si}, ei={ei}"

new_content = content[:si] + NEW_BLOCK + content[ei:]
open(path, 'w', encoding='utf-8').write(new_content)
print(f"Done. Replaced chars {si}-{ei}. New lines: {new_content.count(chr(10))}")
