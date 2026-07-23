import json

transcript_path = r'C:\Users\saksh\.gemini\antigravity-ide\brain\00329759-bc6c-4283-9d74-ac4752e76101\.system_generated\logs\transcript_full.jsonl'
refactor_prompt = "Act as a **senior React frontend engineer"

files_written = []

with open(transcript_path, 'r', encoding='utf-8') as f:
    for line in f:
        data = json.loads(line)
        
        if data.get('type') == 'USER_INPUT':
            content = data.get('content', '')
            if refactor_prompt in content:
                print("Found refactor prompt, stopping extraction.")
                break
                
        if 'tool_calls' in data:
            for tc in data['tool_calls']:
                tool_name = tc.get('function', {}).get('name')
                
                if tool_name == 'default_api:write_to_file':
                    args = tc.get('arguments', {})
                    target_file = args.get('TargetFile')
                    if target_file:
                        files_written.append(target_file)
                        
print("Files written before prompt:")
for fw in set(files_written):
    print(fw)
