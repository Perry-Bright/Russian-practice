import sys, re
pid = sys.argv[1]
with open(f"/proc/{pid}/maps", "r") as maps_file:
    with open(f"/proc/{pid}/mem", "rb") as mem_file:
        for line in maps_file.readlines():
            m = re.match(r'([0-9A-Fa-f]+)-([0-9A-Fa-f]+) ([-r])', line)
            if m.group(3) == 'r':
                start = int(m.group(1), 16)
                end = int(m.group(2), 16)
                try:
                    mem_file.seek(start)
                    chunk = mem_file.read(end - start)
                    idx = 0
                    while True:
                        idx = chunk.find("Мексико-грамматический".encode('utf-8'), idx)
                        if idx == -1: break
                        print("MATCH FOUND:")
                        start_idx = max(0, idx - 100)
                        end_idx = min(len(chunk), idx + 200)
                        print(chunk[start_idx:end_idx].decode('utf-8', errors='ignore'))
                        print("="*40)
                        idx += 1
                except Exception as e:
                    pass
