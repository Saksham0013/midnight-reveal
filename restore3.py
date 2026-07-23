import json
import os
import re

transcript_path = r'C:\Users\saksh\.gemini\antigravity-ide\brain\00329759-bc6c-4283-9d74-ac4752e76101\.system_generated\logs\transcript_full.jsonl'

files_to_restore = [
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\styles\index.css',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\PasscodeScreen.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\CinematicIntro.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\BirthdayCake.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\PhotoGallery.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\GiftBoxes.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\index.css',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\gifts\GiftLetter.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\gifts\GiftTimeline.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\gifts\GiftMedia.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\gifts\GiftInteractive.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\MagicalFinale.jsx'
]

# normalize the paths for comparison
normalized_files = [os.path.normpath(f).lower() for f in files_to_restore]

file_contents = {}

with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            data = json.loads(line)
        except Exception:
            continue
            
        if data.get('type') == 'VIEW_FILE':
            content = data.get('content', '')
            
            # Extract file path using regex
            match = re.search(r'File Path: `file:///([^`]+)`', content)
            if not match:
                continue
                
            file_path = match.group(1).replace('/', '\\')
            norm_path = os.path.normpath(file_path).lower()
            
            # Check if it's one of the files we want, and if we haven't seen it yet
            if norm_path in normalized_files and norm_path not in file_contents:
                lines = content.split('\n')
                code_lines = []
                is_code = False
                for l in lines:
                    if is_code:
                        if l.startswith('The above content shows the entire'):
                            break
                        parts = l.split(': ', 1)
                        if len(parts) == 2 and parts[0].isdigit():
                            code_lines.append(parts[1])
                        else:
                            code_lines.append(l)
                    else:
                        if l.startswith('The following code has been modified'):
                            is_code = True
                            
                if code_lines:
                    file_contents[norm_path] = '\n'.join(code_lines)
                    print(f"Extracted original for: {norm_path}")

print(f"Extracted {len(file_contents)} files total.")

# Write to disk
for original_path in files_to_restore:
    norm_path = os.path.normpath(original_path).lower()
    content = file_contents.get(norm_path)
    if content:
        with open(original_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Restored: {original_path}")
    else:
        print(f"Could not find previous content for: {original_path}")
