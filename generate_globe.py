import urllib.request
import re
import os
import ssl

try:
    ssl._create_default_https_context = ssl._create_unverified_context
    url = 'https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg'

    print('Downloading SVG...')
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    resp = urllib.request.urlopen(req)
    svg_data = resp.read().decode('utf-8')

    print('Modifying colors...')
    svg_data = re.sub(r'fill="[^"]+"', 'fill="#b700ff"', svg_data)
    svg_data = svg_data.replace('fill="#cecece"', 'fill="#b700ff"')
    svg_data = svg_data.replace('fill="#d3d3d3"', 'fill="#b700ff"')
    svg_data = svg_data.replace('fill="#c0c0c0"', 'fill="#b700ff"')
    svg_data = svg_data.replace('fill="none"', 'fill="none"') # keep none

    os.makedirs('assets', exist_ok=True)
    with open('assets/world-map.svg', 'w', encoding='utf-8') as f:
        f.write(svg_data)
    print('SVG modified and saved to assets/world-map.svg')
except Exception as e:
    print(f'Error: {e}')
