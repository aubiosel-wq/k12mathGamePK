import fcntl
import json
import os
import sys
from pathlib import Path


root = Path(__file__).resolve().parent.parent
state = Path(os.environ.get("PK_STATE_DIR") or root / ".pk-runtime").resolve()
state.mkdir(parents=True, exist_ok=True, mode=0o700)
descriptor = os.open(state / "release.lock", os.O_CREAT | os.O_RDWR, 0o600)
try:
    fcntl.flock(descriptor, fcntl.LOCK_EX | fcntl.LOCK_NB)
except BlockingIOError:
    print(json.dumps({"status": "busy"}))
    raise SystemExit(0)

# Keep the advisory lock until the Node release process exits.
os.set_inheritable(descriptor, True)
os.execvp("node", ["node", str(root / "scripts" / "release.mjs"), *sys.argv[1:]])
