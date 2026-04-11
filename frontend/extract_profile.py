import os
import re

logs_path = r"C:\Users\MSI\.gemini\antigravity\brain\bb15cc68-c2d3-4b18-88ba-903e4a03eef7\.system_generated\logs\overview.txt"
with open(logs_path, 'r', encoding='utf-8') as f:
    text = f.read()

# Find all <USER_REQUEST>
requests = re.findall(r'<USER_REQUEST>(.*?)</USER_REQUEST>', text, re.DOTALL)

if requests:
    # Get the last non-empty one that contains a div
    for req in reversed(requests):
        div_start = req.find('<div className="w-[1799px]')
        if div_start != -1:
            code = req[div_start:]
            with open('c:\\game1\\frontend\\raw.txt', 'w', encoding='utf-8') as fw:
                fw.write(code)
            print("Successfully extracted the profile code.")
            break
    else:
        print("Couldn't find the w-[1799px] div")
else:
    print("Couldn't find USER_REQUEST")
