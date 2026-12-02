#!/bin/sh
set -eu

nd300_wrapper_installer=$(mktemp "${TMPDIR:-/tmp}/nd300-installer.XXXXXXXX")
trap 'rm -f "$nd300_wrapper_installer"' EXIT HUP INT TERM
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/QubeTX/qube-network-diagnostics/releases/latest/download/nd-300-installer.sh -o "$nd300_wrapper_installer"
nd300_wrapper_expected=$(sed -n 's/^APP_VERSION="\([0-9][0-9A-Za-z.+-]*\)"$/\1/p' "$nd300_wrapper_installer")
if [ -z "$nd300_wrapper_expected" ]; then
  echo 'The downloaded ND-300 installer did not declare its release version.' >&2; exit 1
fi
# No pipeline: a download or installer failure keeps its real nonzero status.
if sh "$nd300_wrapper_installer"; then :; else
  nd300_wrapper_status=$?
  echo "ND-300 installer exited with code $nd300_wrapper_status." >&2
  exit "$nd300_wrapper_status"
fi
nd300_wrapper_cargo=${CARGO_HOME:-"$HOME/.cargo"}
nd300_wrapper_prefix=${ND300_INSTALL_DIR:-${CARGO_DIST_FORCE_INSTALL_DIR:-${ND300_UNMANAGED_INSTALL:-$nd300_wrapper_cargo}}}
nd300_wrapper_bin="$nd300_wrapper_prefix/bin"
if [ -n "${ND300_UNMANAGED_INSTALL:-}" ] && [ -z "${ND300_INSTALL_DIR:-}" ] &&
   [ -z "${CARGO_DIST_FORCE_INSTALL_DIR:-}" ] && [ "$nd300_wrapper_prefix" != "$nd300_wrapper_cargo" ]; then
  nd300_wrapper_bin=$nd300_wrapper_prefix
fi
for nd300_wrapper_name in nd300 speedqx; do
  nd300_wrapper_executable="$nd300_wrapper_bin/$nd300_wrapper_name"
  if [ ! -x "$nd300_wrapper_executable" ]; then
    echo "Installed binary is missing or not executable: $nd300_wrapper_executable" >&2; exit 1
  fi
  nd300_wrapper_status=0
  if nd300_wrapper_output=$("$nd300_wrapper_executable" --version); then
    if [ "$nd300_wrapper_output" = "$nd300_wrapper_name $nd300_wrapper_expected" ]; then
      printf 'Verified %s %s at %s\n' "$nd300_wrapper_name" "$nd300_wrapper_expected" "$nd300_wrapper_executable"
      continue
    fi
  else
    nd300_wrapper_status=$?
  fi
  echo "Verification failed at $nd300_wrapper_executable (exit $nd300_wrapper_status, output '$nd300_wrapper_output'); expected $nd300_wrapper_name $nd300_wrapper_expected. Repair with the same installer; a new terminal cannot fix a missing, stale, or failing binary." >&2
  exit 1
done
echo 'Open a new terminal to refresh PATH. If a bare command still runs another copy, use the verified full path and correct the older PATH entry.'
