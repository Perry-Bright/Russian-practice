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
                    idx = chunk.find("Мексико-грамматический".encode('utf-8'))
                    if idx != -1:
                        # Find the start of this message by looking backwards for a known delimiter or just take a huge chunk
                        start_idx = max(0, idx - 500)
                        end_idx = min(len(chunk), idx + 35000)
                        extracted = chunk[start_idx:end_idx].decode('utf-8', errors='ignore')
                        with open("extracted_prompt.txt", "w") as f:
                            f.write(extracted)
                        print("Found and saved to extracted_prompt.txt")
                        sys.exit(0)
                except Exception as e:
                    pass
