import socket, os, base64, json, urllib.request, time, sys

def get_tab():
    tabs = json.loads(urllib.request.urlopen('http://localhost:9222/json').read())
    for t in tabs:
        if t.get('type') == 'page' and 'localhost:3000' in t.get('url', ''):
            return t
    return tabs[0]

class CDP:
    def __init__(self):
        tab = get_tab()
        ws_url = tab['webSocketDebuggerUrl']
        path = ws_url.split('localhost:9222')[1]
        self.s = socket.socket()
        self.s.connect(('localhost', 9222))
        key = base64.b64encode(os.urandom(16)).decode()
        req = f'GET {path} HTTP/1.1\r\nHost: localhost:9222\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: {key}\r\nSec-WebSocket-Version: 13\r\n\r\n'
        self.s.sendall(req.encode())
        resp = self.s.recv(4096)
        assert b'101' in resp
        self.msg_id = 0
        self.buf = bytearray()

    def send_frame(self, data_str):
        payload = data_str.encode('utf-8')
        mask = os.urandom(4)
        masked_payload = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
        header = bytearray([0x81])
        length = len(payload)
        if length < 126:
            header.append(0x80 | length)
        elif length < 65536:
            header.append(0x80 | 126)
            header.extend(length.to_bytes(2, 'big'))
        else:
            header.append(0x80 | 127)
            header.extend(length.to_bytes(8, 'big'))
        header.extend(mask)
        self.s.sendall(header + masked_payload)

    def recv_frame(self):
        while True:
            # Check if self.buf has complete frame
            if len(self.buf) >= 2:
                length = self.buf[1] & 0x7f
                offset = 2
                if length == 126:
                    if len(self.buf) >= 4:
                        length = int.from_bytes(self.buf[2:4], 'big')
                        offset = 4
                    else:
                        chunk = self.s.recv(4096)
                        if not chunk: break
                        self.buf.extend(chunk)
                        continue
                elif length == 127:
                    if len(self.buf) >= 10:
                        length = int.from_bytes(self.buf[2:10], 'big')
                        offset = 10
                    else:
                        chunk = self.s.recv(4096)
                        if not chunk: break
                        self.buf.extend(chunk)
                        continue
                if len(self.buf) >= offset + length:
                    payload = self.buf[offset:offset+length]
                    del self.buf[:offset+length]
                    return json.loads(payload.decode('utf-8', errors='ignore'))
            chunk = self.s.recv(4096)
            if not chunk:
                break
            self.buf.extend(chunk)

    def call(self, method, params=None):
        self.msg_id += 1
        curr_id = self.msg_id
        m = {'id': curr_id, 'method': method}
        if params:
            m['params'] = params
        self.send_frame(json.dumps(m))
        while True:
            f = self.recv_frame()
            if f and f.get('id') == curr_id:
                return f

    def evaluate(self, expr):
        res = self.call('Runtime.evaluate', {'expression': expr, 'returnByValue': True})
        return res.get('result', {}).get('result', {}).get('value')

    def set_viewport(self, width, height, mobile=True):
        self.call('Emulation.setDeviceMetricsOverride', {
            'width': width,
            'height': height,
            'deviceScaleFactor': 2,
            'mobile': mobile
        })

    def screenshot(self, path):
        res = self.call('Page.captureScreenshot', {'format': 'png'})
        data = base64.b64decode(res['result']['data'])
        with open(path, 'wb') as f:
            f.write(data)

    def close(self):
        self.s.close()

if __name__ == '__main__':
    cdp = CDP()
    width = int(sys.argv[1]) if len(sys.argv) > 1 else 390
    height = int(sys.argv[2]) if len(sys.argv) > 2 else 844
    mobile = width < 800
    print(f'Testing viewport: {width}x{height} (mobile={mobile})')
    cdp.set_viewport(width, height, mobile)
    cdp.call('Page.navigate', {'url': 'http://localhost:3000/'})
    time.sleep(2.5)
    
    script = '''(() => {
        const sw = document.documentElement.scrollWidth;
        const iw = window.innerWidth;
        const pile = document.querySelector('.mj__pile');
        const pileRect = pile ? pile.getBoundingClientRect() : null;
        const header = document.querySelector('.site-header');
        const headerRect = header ? header.getBoundingClientRect() : null;
        const capsule = document.querySelector('.quiet-capsule-bar');
        const capsuleRect = capsule ? capsule.getBoundingClientRect() : null;
        const actions = document.querySelector('.capsule-actions');
        const actionsRect = actions ? actions.getBoundingClientRect() : null;
        const menuBtn = document.querySelector('.mobile-menu-toggle');
        const menuBtnRect = menuBtn ? menuBtn.getBoundingClientRect() : null;
        
        const overflowing = [];
        for (const el of document.querySelectorAll('*')) {
            const r = el.getBoundingClientRect();
            if (r.right > iw + 2 && r.width > 0 && r.height > 0) {
                overflowing.push({
                    tag: el.tagName, 
                    cls: (el.className || '').toString().slice(0, 45), 
                    right: Math.round(r.right), 
                    width: Math.round(r.width)
                });
            }
        }
        return {
            scrollWidth: sw,
            innerWidth: iw,
            hasOverflow: sw > iw,
            pileRect: pileRect ? {x: Math.round(pileRect.x), y: Math.round(pileRect.y), w: Math.round(pileRect.width), h: Math.round(pileRect.height)} : null,
            headerRect: headerRect ? {w: Math.round(headerRect.width), r: Math.round(headerRect.right)} : null,
            capsuleRect: capsuleRect ? {w: Math.round(capsuleRect.width), r: Math.round(capsuleRect.right)} : null,
            actionsRect: actionsRect ? {w: Math.round(actionsRect.width), r: Math.round(actionsRect.right)} : null,
            menuBtnRect: menuBtnRect ? {w: Math.round(menuBtnRect.width), display: window.getComputedStyle(menuBtn).display} : null,
            overflowCount: overflowing.length,
            overflowSamples: overflowing.slice(0, 10)
        };
    })()'''
    diag = cdp.evaluate(script)
    print(json.dumps(diag, indent=2))
    
    cdp.close()
