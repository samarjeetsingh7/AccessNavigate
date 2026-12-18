# AccessNavigate | M0 setup

Use desktop Chrome 116 or newer. No packages, Node.js, microphone or API key are needed.

1. Extract the archive. Keep the project in a permanent folder. Open the folder containing manifest.json in Antigravity.
2. In Chrome go to `chrome://extensions`, enable Developer mode and choose Load unpacked. Select the same folder.
3. Open tests/library.html in Chrome. From the puzzle-piece menu pin AccessNavigate, then click its icon.
4. Look for “M0 ready — service worker connected. Version 0.1.0”. Select Check again. Save a screenshot of the panel and demo page for Review 2.
5. Manually click the second View details button. Expect “Database Systems — details”. Reset, select Reverse order and click the second View details again. Expect “Computer Networks — details”. The page works independently. No extension access to files is needed.
6. After editing manifest.json or background.js, reload the extension on `chrome://extensions` and reopen the panel. If it fails, inspect Errors on its card. Opening panel/index.html directly does not run the extension.

## Files

- manifest.json declares the extension, toolbar action, worker and side panel permission.
- background.js configures the toolbar action and replies to the panel's setup check.
- panel/index.html and panel/panel.js display the actual check result.
- style.css supplies shared styling.
- tests/library.html and tests/library.js provide a local, synthetic test catalogue. Test controls can reorder results and replace a live button.

## Local checkpoint

If Git is installed, open the project terminal in the folder with manifest.json and run the following after verification. These commands keep the project local.

```sh
git init
git add manifest.json background.js panel style.css tests README.md
git commit -m "M0: verify extension setup and campus library test page"
```

If Git is unavailable, keep the original ZIP as your checkpoint. No online repository is required.

## Review log

- Chrome version and date: __________
- Extension enabled, panel ready and check repeated: __________
- Both test page checks passed: __________
- Screenshot saved at: __________
- Notes or errors: __________

M1 adds the command interface and page connection. DOM pruning, UID indexing, speech and AI are outside this setup.
