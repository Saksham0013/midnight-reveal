import json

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
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\MagicalFinale.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\AudioPlayer.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\components\ParticlesBackground.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\App.jsx',
    r'c:\Users\saksh\OneDrive\Desktop\sansbirth\src\main.jsx'
]

# Track pending view_file calls by tool_call_id
pending_views = {}
# Track extracted file contents
file_contents = {}

with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            data = json.loads(line)
        except:
            continue
            
        if data.get('type') == 'PLANNER_RESPONSE':
            for tc in data.get('tool_calls', []):
                if tc.get('function', {}).get('name') == 'default_api:view_file':
                    args = tc.get('arguments', {})
                    if type(args) == str:
                        try:
                            args = json.loads(args)
                        except:
                            args = {}
                    path = args.get('AbsolutePath')
                    if path and path.lower() in [f.lower() for f in files_to_restore]:
                        # Only record if we haven't extracted it yet
                        if path.lower() not in file_contents:
                            pending_views[tc.get('id')] = path.lower()
                            
        elif data.get('type') == 'TOOL_RESPONSE':
            for tc in data.get('tool_calls', []):
                tc_id = tc.get('id')
                if tc_id in pending_views:
                    path = pending_views[tc_id]
                    content = tc.get('function', {}).get('arguments', '') # Wait, TOOL_RESPONSE has 'content' or 'result'?
                    # In anthropic/openai style, tool result is usually in 'content' of the message or tool_call output.
                    # Let's try to extract from 'content' field directly or tool_calls output
                    # Let's write a safe extractor
                    output = data.get('content', '')
                    if not output and 'function' in tc and 'arguments' in tc['function']:
                         output = tc['function']['arguments']
                         
                    lines = output.split('\n')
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
                        file_contents[path] = '\n'.join(code_lines)
                        del pending_views[tc_id]

print(f"Extracted {len(file_contents)} files.")

for path in files_to_restore:
    content = file_contents.get(path.lower())
    if content:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Restored: {path}")
