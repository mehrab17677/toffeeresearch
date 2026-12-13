"""Print the layers of a Figma frame from cached get_metadata XML, with positions relative to the frame.
Usage: python3 frametree.py <xml files...> -- <node id> [name regex]"""
import sys, re, xml.etree.ElementTree as ET
args = sys.argv[1:]; cut = args.index('--')
files, nid = args[:cut], args[cut + 1]
pat = re.compile(args[cut + 2], re.I) if len(args) > cut + 2 else None
for f in files:
    root = ET.parse(f).getroot()
    for el in root.iter():
        if el.get('id') == nid:
            def walk(e, ox, oy, d):
                for c in e:
                    x = ox + float(c.get('x', 0)); y = oy + float(c.get('y', 0))
                    w = float(c.get('width', 0)); h = float(c.get('height', 0))
                    n = c.get('name', '')
                    if (pat is None and d < 3) or (pat and pat.search(n)):
                        print('  ' * d + f"{c.tag} {n[:60]!r} x={x:.0f} y={y:.0f} w={w:.0f} h={h:.0f}")
                    walk(c, x, y, d + 1)
            print(nid, el.get('name'), el.get('width'), el.get('height'))
            walk(el, 0, 0, 0)
            sys.exit()
print('not found')
