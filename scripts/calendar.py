"""Render the public GitHub calendar with a moving scan line."""
from datetime import date, timedelta
from pathlib import Path
import json, os, urllib.request

def calendar():
    query = """{user(login:"EklavyPatel"){contributionsCollection{
      contributionCalendar{totalContributions weeks{contributionDays{date contributionLevel}}}
    }}}"""
    req = urllib.request.Request("https://api.github.com/graphql",
        data=json.dumps({"query":query}).encode(),
        headers={"Authorization":"Bearer "+os.environ["GH_TOKEN"], "Content-Type":"application/json"})
    with urllib.request.urlopen(req, timeout=30) as res:
        cal = json.load(res)["data"]["user"]["contributionsCollection"]["contributionCalendar"]
    levels = ["NONE","FIRST_QUARTILE","SECOND_QUARTILE","THIRD_QUARTILE","FOURTH_QUARTILE"]
    days = [d for w in cal["weeks"] for d in w["contributionDays"]]
    return date.fromisoformat(days[-1]["date"]), cal["totalContributions"], [levels.index(d["contributionLevel"]) for d in days]

def render(end, count, levels):
    colors = ["#211c25","#642234","#ab2842","#ff4359","#ffd3c9"]
    start = end - timedelta(days=len(levels)-1)
    offset = (start.weekday()+1)%7
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 168" width="1600" height="336">',
           f'<title>{count} contributions in the year through {end}</title>',
           '<rect width="800" height="168" fill="#09090e"/>',
           '<style>text{font-family:monospace}@media(prefers-reduced-motion:no-preference){#scan{animation:pass 9s linear infinite}}@keyframes pass{from{transform:translateX(-20px)}to{transform:translateX(801px)}}</style>',
           f'<text x="27" y="32" fill="#fff6f6" font-size="19">{count} contributions</text>',
           f'<text x="771" y="32" text-anchor="end" fill="#ff7380" font-size="15">YEAR TO {end}</text>']
    for k,c in enumerate(colors):
        cells = []
        for i,lvl in enumerate(levels):
            if lvl==k:
                x,y=divmod(offset+i,7)
                cells.append(f'M{25+x*14} {51+y*14}h11v11h-11z')
        svg.append(f'<path fill="{c}" d="{"".join(cells)}"/>')
    svg.append('<rect id="scan" y="46" x="-1" width="2" height="106" fill="#ff5469" opacity=".7"/></svg>')
    Path('assets/activity.svg').write_text('\n'.join(svg))

if __name__=="__main__":
    render(*calendar())
