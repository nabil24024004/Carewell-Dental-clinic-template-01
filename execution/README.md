# Execution Scripts

> Deterministic Python scripts that **do the work**.

## Purpose

Execution scripts handle the heavy lifting:
- API calls
- Data processing
- File operations
- Database interactions
- External service integrations

## Design Principles

1. **Deterministic** — Same inputs = same outputs
2. **Testable** — Can be run in isolation
3. **Well-commented** — Future you (or the AI) should understand why
4. **Single responsibility** — One script, one job

## Script Template

```python
#!/usr/bin/env python3
"""
Script: script_name.py
Purpose: Brief description of what this script does

Usage:
    python script_name.py --input <path> --output <path>

Inputs:
    - input: Description of input

Outputs:
    - output: Description of output

Dependencies:
    - requests
    - python-dotenv
"""

import os
import sys
import argparse
from dotenv import load_dotenv

# Load environment variables
load_dotenv()


def main(input_path: str, output_path: str) -> None:
    """
    Main execution logic.
    
    Args:
        input_path: Path to input file/data
        output_path: Path for output file/data
    """
    # Your logic here
    pass


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Script description")
    parser.add_argument("--input", required=True, help="Input path")
    parser.add_argument("--output", required=True, help="Output path")
    
    args = parser.parse_args()
    main(args.input, args.output)
```

## Environment Variables

All secrets and API keys go in `.env`:

```env
# API Keys
GOOGLE_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here

# Service URLs
API_BASE_URL=https://api.example.com
```

## Naming Convention

Use lowercase with underscores: `scrape_single_site.py`, `process_images.py`
