import sys
import psutil
for p in psutil.process_iter(['pid', 'cmdline']):
    try:
        if 'control-plane-api' in ' '.join(p.cmdline()):
            print(p.cmdline())
    except:
        pass
