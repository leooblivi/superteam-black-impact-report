from pathlib import Path
import subprocess
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
target = root.parent / 'Superteam-Black-Jul-Nov-2026-Reworked.zip'
paths = subprocess.check_output(['git', 'ls-files', '--cached', '--others', '--exclude-standard', '-z'], cwd=root).decode().split('\0')
with ZipFile(target, 'w', ZIP_DEFLATED, compresslevel=6) as archive:
    for relative in sorted(set(paths)):
        if not relative:
            continue
        file = root / relative
        if file.is_file():
            archive.write(file, 'superteam-black-report/' + relative)
print(f'{target}\n{target.stat().st_size:,} bytes')
