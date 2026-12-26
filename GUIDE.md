# Put Ladders of Faith and Steps of Faith on Google Play (from your tablet)

The app is called PTLN Bible Games. It opens a games menu on ptln.org, so when you fix the games on the website, the app updates by itself.

## Part 1. Upload the new website files (about 10 minutes)
1. Unzip ptln-play-app.zip in the Files app (press and hold, then Extract).
2. On github.com, open sirmilo7/paul-timothy-leadership-network.
3. Tap Add file > Upload files, pick all 17 files in the "upload-to-github" folder, and tap Commit changes. If GitHub makes copies named "something (1).html", delete those copies afterwards.
4. Wait 2 to 3 minutes, then open https://ptln.org/app.html. You should see the games menu with two Play buttons.

## Part 2. Build the app with PWABuilder (about 15 minutes, free)
5. Open pwabuilder.com in Chrome, type https://ptln.org/app.html and tap Start.
6. Tap Package for stores, choose Android, then Generate package.
7. Fill in the options from store-kit/store-listing-and-forms.md (Package ID org.ptln.games, notifications and location off, signing key New), then Download.
8. The download holds app-release-bundle.aab, signing.keystore and signing-key-info.txt. Save signing.keystore and signing-key-info.txt in the ministry Google Drive. You need them for every future update.

## Part 3. Set up the app in Play Console (once Google finishes your identity check)
9. In Play Console, tap Create app: name PTLN Bible Games, English (United States), Game, Free. The declaration boxes are yours to tick.
10. Fill in App content and Store listing using store-kit/store-listing-and-forms.md, and upload the app icon and feature graphic from store-kit.
11. Go to Testing > Internal testing, create a release and upload app-release-bundle.aab (accept Play App Signing when asked).
12. Open Test and release > App integrity > App signing. Send me the SHA-256 of the App signing key and the SHA-256 in signing-key-info.txt (a screenshot is fine). I'll send back the finished assetlinks.json.
13. On GitHub, tap Add file > Create new file, name it .well-known/assetlinks.json, paste the text and commit. Check that https://ptln.org/.well-known/assetlinks.json shows it.
14. Install the internal test on your tablet. If a web address bar shows at the top, step 13 isn't working yet; tell me.

If the Play Console dashboard says you need a closed test, Google wants 12 testers opted in for 14 days in a row before you can publish. That applies to personal accounts, not organization accounts.

## Last step
15. Send the app for review and publish to Google Play. I'll wait for your yes before this one.
