#!/usr/bin/env python3
"""Opt-in local reproduction. Makes two real Codex requests using your configuration."""
import argparse
import json
from pathlib import Path
import subprocess
import tempfile
import time

ap = argparse.ArgumentParser(description=__doc__)
ap.add_argument('--out', type=Path, required=True, help='New directory for logs and HTML.')
ap.add_argument('--model', required=True, help='Use the same explicit Codex model in both arms.')
ap.add_argument('--reverse', action='store_true', help='Counterbalance order on a later repetition.')
args = ap.parse_args()
out = args.out.resolve()
out.mkdir(parents=True, exist_ok=False)
here = Path(__file__).resolve().parent
brief = (here / 'brief.txt').read_text(encoding='utf-8')
skill_dir = here.parent / 'skills' / 'gestalt-ui-review'
skill = (skill_dir / 'SKILL.md').read_text(encoding='utf-8')
playbook = (skill_dir / 'references' / 'review-playbook.md').read_text(encoding='utf-8')
reports = []
for arm in (('skill', 'baseline') if args.reverse else ('baseline', 'skill')):
    prompt = brief
    if arm == 'skill':
        prompt += '\nApply the supplied skill.\n<skill>\n' + skill + '\n</skill>\n<playbook>\n' + playbook + '\n</playbook>\n'
    (out / f'{arm}.prompt.txt').write_text(prompt, encoding='utf-8')
    cmd = ['codex', 'exec', '--json', '--ephemeral', '--skip-git-repo-check',
           '--sandbox', 'read-only', '--model', args.model]
    with tempfile.TemporaryDirectory(prefix='gestalt-bench-') as empty:
        with (out / f'{arm}.jsonl').open('w', encoding='utf-8') as stdout, (out / f'{arm}.stderr.txt').open('w', encoding='utf-8') as stderr:
            start = time.perf_counter()
            result = subprocess.run(cmd + ['-C', empty, '-o', str(out / f'{arm}.html'), '-'],
                                    input=prompt, encoding='utf-8', stdout=stdout, stderr=stderr)
            seconds = round(time.perf_counter() - start, 3)
    events = []
    for line in (out / f'{arm}.jsonl').read_text(encoding='utf-8').splitlines():
        try:
            events.append(json.loads(line))
        except json.JSONDecodeError:
            pass
    completed = [event for event in events if event.get('type') == 'turn.completed']
    reported_usage = completed[-1].get('usage') if result.returncode == 0 and completed else None
    tool_events = [e for e in events if (e.get('item') or {}).get('type') in {'command_execution','mcp_tool_call','web_search','file_change'}]
    reports.append(dict(arm=arm, model=args.model, wall_seconds=seconds, exit_code=result.returncode,
                        usage=reported_usage, observed_tool_events=len(tool_events)))
summary = json.dumps(reports, ensure_ascii=False, indent=2)
(out / 'metrics.json').write_text(summary + '\n', encoding='utf-8')
print(summary)
