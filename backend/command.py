from xmlrpc.client import boolean

ALLOWED_COMMANDS:list[str] = [
    
]
SKIP_CHECK:boolean = True
class Command():
    def __init__(self, command: str):
        if not SKIP_CHECK:
            if command not in ALLOWED_COMMANDS:
                raise ValueError(f"Invalid command: {command}")
        self.command = command
