# Public résumé

The downloadable [résumé](../apps/portfolio-hub/public/David-Turner-Resume.pdf) is generated from [the source](../scripts/build-resume.py). The source holds the wording, links, and layout. Update it when verified professional evidence changes.

## Rebuild

From the repository root, use Python 3 in a virtual environment.

```bash
python -m pip install reportlab==4.4.10
python scripts/build-resume.py
```

The script writes the public PDF directly. Check the page layout and links after rebuilding. The [contribution inventory](professional-evidence/contributions.md) supplies the dated upstream status record.
