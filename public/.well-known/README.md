# Android App Links verification

`assetlinks.json` proves that the Dokkit Android app (`com.dokkit.app`) may
handle `https://www.dokkit.space/app`, `https://dokkit.space/app` and the auth
callbacks under `/app/api/auth/...`.

The SHA-256 fingerprint above is read from the APK currently published at
`https://github.com/mkuhtze-code/task-manager/releases/download/android-latest/dokkit-android.apk`.
That APK uses the CI debug keystore (`CN=Android Debug`). CI caches it at an
explicit path and Gradle is configured to use that path, so future builds keep
the same signature. If the cache is lost or evicted, CI creates a new key and
the fingerprint here must be updated again. Read it with:

```bash
curl -LO https://github.com/mkuhtze-code/task-manager/releases/download/android-latest/dokkit-android.apk
keytool -printcert -jarfile dokkit-android.apk | grep SHA256
```

## Add the release keystore fingerprint

Once the owner adds the `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` and
`KEY_PASSWORD` repository secrets in `task-manager`, CI signs the APK with the
release keystore. Add that certificate's SHA-256 fingerprint to the
`sha256_cert_fingerprints` array in `assetlinks.json`. Keep the debug
fingerprint while debug APKs are still distributed, or replace it once the
release APK is the only download.

Read the release fingerprint with:

```bash
keytool -list -v -keystore dokkit-release.keystore -alias "$KEY_ALIAS" | grep SHA256
```

Copy the colon-separated value into the array, commit, and merge. `dokkit-site`
deploys on merge. Verify the live file with:

```bash
curl -i https://www.dokkit.space/.well-known/assetlinks.json
```
