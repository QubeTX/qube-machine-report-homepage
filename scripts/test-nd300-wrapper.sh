#!/bin/sh
# Offline executable fixtures; never execute a real installer.
set -eu
repo=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT HUP INT TERM
mkdir -p "$work/stubs" "$work/home"
cat > "$work/stubs/curl" <<'EOF'
#!/bin/sh
set -eu
if [ "$ND300_FIXTURE_MODE" = download-failure ]; then exit 22; fi
while [ "$#" -gt 0 ]; do
  if [ "$1" = -o ]; then cp "$ND300_FIXTURE_INSTALLER" "$2"; exit 0; fi
  shift
done
exit 1
EOF
cat > "$work/installer" <<'EOF'
#!/bin/sh
set -eu
APP_VERSION="9.8.7"
if [ "$ND300_FIXTURE_MODE" = installer-failure ]; then exit 37; fi
mkdir -p "$ND300_FIXTURE_BIN"
for name in nd300 speedqx; do
  if [ "$name" = speedqx ] && [ "$ND300_FIXTURE_MODE" = missing ]; then continue; fi
  cp "$ND300_FIXTURE_COMMAND" "$ND300_FIXTURE_BIN/$name"
  chmod +x "$ND300_FIXTURE_BIN/$name"
done
EOF
cat > "$work/command" <<'EOF'
#!/bin/sh
name=${0##*/}
if [ "$name" = speedqx ]; then
  case "$ND300_FIXTURE_MODE" in
    stale) echo 'speedqx 9.8.6'; exit 0 ;;
    nonzero) echo 'speedqx 9.8.7'; exit 23 ;;
    wrong-name) echo 'other 9.8.7'; exit 0 ;;
  esac
fi
printf '%s 9.8.7\n' "$name"
EOF
# PATH decoys always report success. Verification must use the installed paths.
cp "$work/command" "$work/stubs/nd300"
cp "$work/command" "$work/stubs/speedqx"
chmod +x "$work/stubs/"* "$work/command"
case_number=0
run_case() {
  mode=$1; prefix=$2; layout=$3; expected=$4; shift 4
  case_number=$((case_number + 1))
  destination="$prefix"
  if [ "$layout" = cargo-home ]; then destination="$prefix/bin"; fi
  set +e
  env -u ND300_INSTALL_DIR -u CARGO_DIST_FORCE_INSTALL_DIR -u ND300_UNMANAGED_INSTALL \
    HOME="$work/home" CARGO_HOME="$work/cargo-$case_number" PATH="$work/stubs:$PATH" \
    ND300_FIXTURE_MODE="$mode" ND300_FIXTURE_BIN="$destination" \
    ND300_FIXTURE_INSTALLER="$work/installer" ND300_FIXTURE_COMMAND="$work/command" \
    "$@" sh "$repo/public/install-nd300.sh" > "$work/output-$case_number" 2>&1
  result=$?
  set -e
  if [ "$expected" = success ]; then
    if [ "$result" -ne 0 ]; then cat "$work/output-$case_number"; exit 1; fi
    if ! grep -F "Verified speedqx 9.8.7 at $destination/speedqx" "$work/output-$case_number" > /dev/null; then
      cat "$work/output-$case_number"; exit 1
    fi
  elif [ "$result" -eq 0 ]; then
    echo "Fixture unexpectedly succeeded: $mode" >&2; cat "$work/output-$case_number"; exit 1
  elif [ "$expected" != failure ] && [ "$result" -ne "$expected" ]; then
    echo "Wrong actual exit status: $mode expected=$expected actual=$result" >&2; exit 1
  fi
  if [ "$mode" = nonzero ] && ! grep -F '(exit 23,' "$work/output-$case_number" > /dev/null; then
    echo 'The real version-process exit code was lost' >&2; exit 1
  fi
}
run_case good "$work/cargo-1" cargo-home success
run_case good "$work/app prefix" cargo-home success ND300_INSTALL_DIR="$work/app prefix"
run_case good "$work/generic" cargo-home success CARGO_DIST_FORCE_INSTALL_DIR="$work/generic"
run_case good "$work/flat" flat success ND300_UNMANAGED_INSTALL="$work/flat"
run_case good "$work/preferred" cargo-home success ND300_INSTALL_DIR="$work/preferred" CARGO_DIST_FORCE_INSTALL_DIR="$work/ignored" ND300_UNMANAGED_INSTALL="$work/ignored-flat"
run_case good "$work/cargo-6" cargo-home success ND300_UNMANAGED_INSTALL="$work/cargo-6"
for mode in missing stale nonzero wrong-name; do
  run_case "$mode" "$work/$mode" cargo-home failure ND300_INSTALL_DIR="$work/$mode"
done
run_case installer-failure "$work/unused" cargo-home 37 ND300_INSTALL_DIR="$work/unused"
run_case download-failure "$work/unused" cargo-home 22 ND300_INSTALL_DIR="$work/unused"
printf 'ND-300 shell wrapper executable fixtures: PASS (%s cases)\n' "$case_number"
