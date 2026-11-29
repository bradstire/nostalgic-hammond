#!/usr/bin/env python3
"""Tell IndexNow (Bing and the engines sharing its index) which URLs exist.

Run after a deploy that added or changed pages. For each shop: read the live
sitemap, check the key file is live on that host, then POST the URL list to
https://api.indexnow.org/indexnow (protocol: https://www.indexnow.org/documentation).
No account or sign-in. Does not reach Google.

  python3 scripts/indexnow_ping.py            # all three shops
  python3 scripts/indexnow_ping.py --dry-run  # print what would be sent
  python3 scripts/indexnow_ping.py --host www.nostalgicsfv.com

Responses: 200 submitted; 202 received, key validation pending; 400 invalid
format; 403 key not valid; 422 URLs not on the host; 429 too many requests.
"""
import glob, json, os, re, sys, urllib.request

HOSTS = ['www.nostalgichammond.com', 'www.nostalgichattiesburg.com', 'www.nostalgicsfv.com']
UA = {'User-Agent': 'Mozilla/5.0 NT-indexnow'}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def key():
    for p in glob.glob(os.path.join(ROOT, 'public', '*.txt')):
        name = os.path.basename(p)[:-4]
        if re.fullmatch(r'[0-9a-f]{32}', name) and open(p).read().strip() == name:
            return name
    sys.exit('no key file in public/')


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.status, r.read().decode('utf8', 'replace')


def urls(host):
    _, idx = get(f'https://{host}/sitemap-index.xml')
    out = []
    for sm in re.findall(r'<loc>([^<]+)</loc>', idx):
        out += re.findall(r'<loc>([^<]+)</loc>', get(sm)[1])
    return [u for u in out if u.startswith(f'https://{host}/')]


def main():
    dry = '--dry-run' in sys.argv
    hosts = [sys.argv[sys.argv.index('--host') + 1]] if '--host' in sys.argv else HOSTS
    k = key()
    for host in hosts:
        loc = f'https://{host}/{k}.txt'
        try:
            live = get(loc)[1].strip() == k
        except Exception:
            live = False
        lst = urls(host)
        if not live:
            print(host, 'SKIPPED: key file not live at', loc)
            continue
        if dry:
            print(host, 'would send', len(lst), 'URLs')
            continue
        body = json.dumps({'host': host, 'key': k, 'keyLocation': loc, 'urlList': lst}).encode()
        req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, method='POST',
                                     headers={'Content-Type': 'application/json; charset=utf-8', **UA})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                print(host, len(lst), 'URLs ->', r.status)
        except urllib.error.HTTPError as e:
            print(host, len(lst), 'URLs ->', e.code, e.read().decode('utf8', 'replace')[:200])


if __name__ == '__main__':
    main()
