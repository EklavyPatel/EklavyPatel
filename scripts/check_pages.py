"""Add the launch link only after the published desktop is reachable."""
from pathlib import Path
from urllib.request import urlopen
from urllib.error import URLError

URL = "https://eklavypatel.github.io/EklavyPatel/"
def check():
    readme = Path("README.md")
    text = readme.read_text()
    if URL in text:
        return
    try:
        with urlopen(URL, timeout=15) as response:
            if response.geturl() != URL or b'<title>AURA OS' not in response.read(8192):
                return
        with urlopen(URL + "desktop.js", timeout=15) as script:
            if b'const apps =' not in script.read(2048):
                return
    except (URLError, TimeoutError):
        print("Desktop unavailable. Keeping the download link.")
        return
    readme.write_text(text.replace("**AURA OS**", f"**[Launch AURA OS ↗]({URL})**", 1))

if __name__ == "__main__":
    check()
