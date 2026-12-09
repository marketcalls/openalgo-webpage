#!/usr/bin/env bash
#
# OpenAlgo installer and updater for macOS and Linux
#
#   curl -fsSL https://openalgo.in/install.sh | bash
#
# The first run installs OpenAlgo in the folder you run the command from, and
# starts it. If that folder is empty, OpenAlgo goes straight into it. If it
# already has other files, OpenAlgo goes into an openalgo folder inside it.
# Run the same command again from that folder to update: it backs up your
# databases, downloads the latest code, updates the Python packages, upgrades
# the databases and starts OpenAlgo again. Your .env file and your databases
# are never replaced.
#
# Optional settings, as environment variables:
#   OPENALGO_DIR=/some/path   install into that folder instead of the current one
#   OPENALGO_NO_START=1       install or update without starting OpenAlgo
#
#   curl -fsSL https://openalgo.in/install.sh | OPENALGO_DIR="$PWD/algo" bash
#
# This sets OpenAlgo up to run on this computer (http://127.0.0.1:5000). For a
# server with its own domain name and HTTPS, use the server installer in
# https://github.com/marketcalls/openalgo/tree/main/install instead.
#
# Everything runs inside main(), which is called on the last line, so a
# download that is cut off part way runs nothing.

REPO_URL="https://github.com/marketcalls/openalgo.git"
INSTALL_CMD="curl -fsSL https://openalgo.in/install.sh | bash"

STEP=0
TOTAL=0

say() { printf '%s\n' "$*"; }
ok() { printf '  [OK] %s\n' "$*"; }
note() { printf '  [NOTE] %s\n' "$*"; }

step() {
    STEP=$((STEP + 1))
    printf '\n[%s/%s] %s\n' "$STEP" "$TOTAL" "$1"
}

# die "headline" "line" "line" ... prints the message and stops.
die() {
    printf '\n[ERROR] %s\n' "$1" >&2
    shift
    for line in "$@"; do
        printf '        %s\n' "$line" >&2
    done
    printf '\n' >&2
    exit 1
}

detect_platform() {
    case "$(uname -s)" in
        Darwin) PLATFORM="macos" ;;
        Linux) PLATFORM="linux" ;;
        *)
            die "This installer is for macOS and Linux." \
                "On Windows, open PowerShell and run:" \
                "irm https://openalgo.in/install.ps1 | iex"
            ;;
    esac
    SUDO=""
    if [ "$(id -u)" -ne 0 ]; then
        SUDO="sudo"
    fi
}

is_openalgo_dir() {
    [ -d "$1/.git" ] && [ -f "$1/app.py" ] && [ -d "$1/upgrade" ]
}

dir_is_empty() {
    [ -d "$1" ] || return 1
    [ -z "$(ls -A "$1" 2>/dev/null)" ]
}

choose_mode() {
    HERE="$(pwd)"
    case "$HERE" in
        */) HERE="${HERE%/}" ;;
    esac
    if [ -n "${OPENALGO_DIR:-}" ]; then
        DIR="$OPENALGO_DIR"
    elif is_openalgo_dir "$HERE"; then
        DIR="$HERE"
    elif is_openalgo_dir "$HERE/openalgo"; then
        DIR="$HERE/openalgo"
    elif dir_is_empty "$HERE"; then
        DIR="$HERE"
    else
        DIR="$HERE/openalgo"
    fi
    case "$DIR" in
        */) DIR="${DIR%/}" ;;
    esac
    if [ -d "$DIR/.git" ]; then
        if ! is_openalgo_dir "$DIR"; then
            die "$DIR is a git folder, but not an OpenAlgo install." \
                "Move or rename that folder, then run the install command again from this folder:" \
                "$INSTALL_CMD"
        fi
        MODE="update"
        TOTAL=5
    elif [ -e "$DIR" ] && [ -n "$(ls -A "$DIR" 2>/dev/null)" ]; then
        die "$DIR already exists and is not an OpenAlgo install." \
            "Move or rename that folder, then run the install command again from this folder:" \
            "$INSTALL_CMD"
    else
        MODE="install"
        TOTAL=3
    fi
}

ensure_git() {
    if git --version >/dev/null 2>&1; then
        ok "$(git --version)"
        return
    fi
    if [ "$PLATFORM" = "macos" ]; then
        xcode-select --install >/dev/null 2>&1 || true
        die "Git is not installed." \
            "macOS is opening a window to install the Command Line Tools, which include Git." \
            "When that finishes, run the install command again:" \
            "$INSTALL_CMD"
    fi
    say "  Git is not installed. Installing it (you may be asked for your password)..."
    if command -v apt-get >/dev/null 2>&1; then
        $SUDO apt-get update -qq </dev/null && $SUDO apt-get install -y -qq git </dev/null
    elif command -v dnf >/dev/null 2>&1; then
        $SUDO dnf install -y -q git </dev/null
    elif command -v yum >/dev/null 2>&1; then
        $SUDO yum install -y -q git </dev/null
    elif command -v pacman >/dev/null 2>&1; then
        $SUDO pacman -S --noconfirm git </dev/null
    fi
    if ! git --version >/dev/null 2>&1; then
        die "Git could not be installed." \
            "Install Git with your system's package manager, then run the install command again:" \
            "$INSTALL_CMD"
    fi
    ok "$(git --version)"
}

# The folders uv's own installer puts it in, in the installer's order.
uv_dirs() {
    if [ -n "${UV_INSTALL_DIR:-}" ]; then printf '%s\n' "$UV_INSTALL_DIR"; fi
    if [ -n "${XDG_BIN_HOME:-}" ]; then printf '%s\n' "$XDG_BIN_HOME"; fi
    if [ -n "${XDG_DATA_HOME:-}" ]; then printf '%s\n' "$XDG_DATA_HOME/../bin"; fi
    printf '%s\n' "$HOME/.local/bin" "$HOME/.cargo/bin"
}

# Puts the first of those folders that holds uv at the front of PATH.
use_installed_uv() {
    local bindir
    while IFS= read -r bindir; do
        if [ -n "$bindir" ] && [ -x "$bindir/uv" ]; then
            PATH="$bindir:$PATH"
            export PATH
            return 0
        fi
    done <<EOF
$(uv_dirs)
EOF
    return 1
}

ensure_uv() {
    if ! command -v uv >/dev/null 2>&1; then
        use_installed_uv || true
    fi
    if ! command -v uv >/dev/null 2>&1; then
        say "  uv is not installed. Installing it (it sets up Python for OpenAlgo)..."
        if command -v curl >/dev/null 2>&1; then
            curl -LsSf https://astral.sh/uv/install.sh | sh
        elif command -v wget >/dev/null 2>&1; then
            wget -qO- https://astral.sh/uv/install.sh | sh
        else
            die "uv is not installed, and neither curl nor wget is available to download it." \
                "Install curl with your system's package manager, then run the install command again:" \
                "$INSTALL_CMD"
        fi
        # Use the copy just installed, even if an older one is on PATH.
        use_installed_uv || true
    fi
    if ! command -v uv >/dev/null 2>&1; then
        die "uv could not be installed." \
            "Install it by following https://docs.astral.sh/uv/getting-started/installation/" \
            "and then run the install command again:" \
            "$INSTALL_CMD"
    fi
    ok "$(uv --version)"
}

# Prints the value of a KEY='value' line in .env, without quotes.
env_value() {
    if [ -f "$DIR/.env" ]; then
        sed -n "s/^[[:space:]]*$1[[:space:]]*=[[:space:]]*//p" "$DIR/.env" | head -n 1 | sed 's/#.*//' | tr -d "\"' \r"
    fi
}

port_in_use() {
    (exec 3<>"/dev/tcp/127.0.0.1/$1") >/dev/null 2>&1
}

app_port() {
    local port
    port="$(env_value FLASK_PORT)"
    printf '%s' "${port:-5000}"
}

airplay_hint() {
    if [ "$PLATFORM" = "macos" ] && [ "$1" = "5000" ]; then
        note "On macOS, AirPlay Receiver uses port 5000. Turn it off in System Settings,"
        note "under General > AirDrop & Handoff, and OpenAlgo can use the port."
    fi
}

# True when a Python from this install's .venv is running.
openalgo_is_running() {
    ps -A -o args= 2>/dev/null | grep -F -- "$DIR/.venv/" | grep -v -F "grep" >/dev/null 2>&1
}

stop_if_running() {
    local port
    port="$(app_port)"
    if openalgo_is_running; then
        die "OpenAlgo is running from $DIR." \
            "Stop it first (press Ctrl+C in the window where it runs), then run the install command again:" \
            "$INSTALL_CMD"
    fi
    if port_in_use "$port"; then
        if [ "$PLATFORM" = "macos" ] && [ "$port" = "5000" ]; then
            die "Another program is using port 5000, which OpenAlgo runs on." \
                "On macOS this is usually AirPlay Receiver: turn it off in System Settings," \
                "under General > AirDrop & Handoff. If it is OpenAlgo, stop it first" \
                "(press Ctrl+C in the window where it runs). Then run the install command again:" \
                "$INSTALL_CMD"
        fi
        die "Another program is using port $port, which OpenAlgo runs on." \
            "If that is OpenAlgo, stop it first (press Ctrl+C in the window where it runs)," \
            "then run the install command again:" \
            "$INSTALL_CMD"
    fi
}

backup_databases() {
    local stamp count file
    BACKUP_DIR=""
    stamp="$(date +%Y%m%d_%H%M%S)"
    count=0
    for file in "$DIR"/db/*.db "$DIR"/db/*.db-wal "$DIR"/db/*.duckdb "$DIR"/db/*.duckdb.wal; do
        [ -f "$file" ] || continue
        if [ "$count" -eq 0 ]; then
            BACKUP_DIR="$DIR/db/backup_$stamp"
            mkdir -p "$BACKUP_DIR" || die "Could not create the backup folder $BACKUP_DIR." \
                "Nothing has been changed. Check that the disk has free space, then run the install command again."
        fi
        cp -p "$file" "$BACKUP_DIR/" || die "Could not back up $(basename "$file")." \
            "Nothing has been changed. Check that the disk has free space, then run the install command again."
        count=$((count + 1))
    done
    if [ "$count" -eq 0 ]; then
        ok "No databases yet, so there is nothing to back up."
    else
        ok "Backed up $count database file(s) to $BACKUP_DIR"
    fi
}

download_update() {
    local stamp
    cd "$DIR" || die "Could not open $DIR."
    BEFORE="$(git rev-parse --short HEAD 2>/dev/null)"
    STASHED=""
    if [ -n "$(git status --porcelain --untracked-files=no 2>/dev/null)" ]; then
        stamp="$(date +%Y%m%d_%H%M%S)"
        git stash push -q -m "before OpenAlgo update $stamp" ||
            die "Could not set your changes to OpenAlgo's files aside." "Nothing has been updated."
        STASHED="1"
        note "Your changes to OpenAlgo's own files were set aside."
        note "To bring them back, run: cd \"$DIR\" && git stash pop"
    fi
    if ! git pull --ff-only; then
        if [ -n "$STASHED" ]; then
            die "Could not download the latest code." \
                "Check your internet connection, then run the install command again." \
                "Your changes were set aside; bring them back with: cd \"$DIR\" && git stash pop"
        fi
        die "Could not download the latest code." \
            "Check your internet connection, then run the install command again."
    fi
    AFTER="$(git rev-parse --short HEAD 2>/dev/null)"
    if [ "$BEFORE" = "$AFTER" ]; then
        ok "Already up to date ($AFTER)"
    else
        ok "Updated $BEFORE to $AFTER"
    fi
}

sync_packages() {
    cd "$DIR" || die "Could not open $DIR."
    uv sync || die "Could not install the Python packages OpenAlgo needs." \
        "Check your internet connection, then run the install command again:" \
        "$INSTALL_CMD"
    ok "Python packages are ready."
}

upgrade_databases() {
    cd "$DIR" || die "Could not open $DIR."
    if ! ls "$DIR"/db/*.db >/dev/null 2>&1; then
        ok "No databases yet. OpenAlgo creates them when it first starts."
        return
    fi
    if [ ! -f "upgrade/migrate_all.py" ]; then
        note "No database upgrade script was found, so this step was skipped."
        return
    fi
    if ! uv run upgrade/migrate_all.py; then
        die "The database upgrade did not finish, so OpenAlgo was not started." \
            "Your databases were backed up to $BACKUP_DIR before the update." \
            "Ask for help in the OpenAlgo community: https://openalgo.in/discord"
    fi
    ok "Databases are up to date."
}

check_env_file() {
    if [ -f "$DIR/.env" ]; then
        return
    fi
    if ls "$DIR"/db/*.db >/dev/null 2>&1; then
        die "This install has databases but no .env file, so OpenAlgo was not started." \
            "Restore your .env from a backup into $DIR, then start OpenAlgo." \
            "A new .env would carry new security keys and make your saved password," \
            "API key and broker keys unreadable."
    fi
}

open_browser_when_ready() {
    local url="$1" port="$2" opener=""
    if [ "$PLATFORM" = "macos" ]; then
        opener="open"
    elif [ -n "${DISPLAY:-}${WAYLAND_DISPLAY:-}" ] && command -v xdg-open >/dev/null 2>&1; then
        opener="xdg-open"
    fi
    if [ -z "$opener" ]; then
        return
    fi
    (
        tries=0
        while [ "$tries" -lt 180 ]; do
            if (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null; then
                sleep 1
                "$opener" "$url"
                exit 0
            fi
            sleep 1
            tries=$((tries + 1))
        done
    ) </dev/null >/dev/null 2>&1 &
}

start_openalgo() {
    local port url
    port="$(app_port)"
    url="http://127.0.0.1:$port"
    if [ "${OPENALGO_NO_START:-}" = "1" ]; then
        say ""
        say "To start OpenAlgo:  cd \"$DIR\" && uv run app.py"
        say "Then open $url in your browser."
        return
    fi
    if port_in_use "$port"; then
        say ""
        note "Port $port is already in use, so OpenAlgo was not started."
        airplay_hint "$port"
        say "  To start it later:  cd \"$DIR\" && uv run app.py"
        return
    fi
    say ""
    say "Starting OpenAlgo at $url"
    say "Keep this window open while you use OpenAlgo. Press Ctrl+C to stop it."
    say "To start it again later:  cd \"$DIR\" && uv run app.py"
    say ""
    open_browser_when_ready "$url" "$port"
    cd "$DIR" || die "Could not open $DIR."
    # Give OpenAlgo the terminal, so it can ask a question on start if it needs to.
    if (exec </dev/tty) 2>/dev/null; then
        exec uv run app.py </dev/tty
    fi
    exec uv run app.py
}

main() {
    detect_platform
    choose_mode
    say ""
    if [ "$MODE" = "install" ]; then
        say "Installing OpenAlgo into $DIR"
    else
        say "Updating OpenAlgo in $DIR"
    fi

    step "Checking for Git and uv"
    ensure_git
    ensure_uv

    if [ "$MODE" = "install" ]; then
        step "Downloading OpenAlgo"
        mkdir -p "$(dirname "$DIR")" || die "Could not create $(dirname "$DIR")."
        git clone --filter=blob:none "$REPO_URL" "$DIR" ||
            die "The download failed." \
                "Check your internet connection, then run the install command again:" \
                "$INSTALL_CMD"
        ok "Downloaded into $DIR"

        step "Installing Python and the packages OpenAlgo needs"
        sync_packages

        say ""
        say "OpenAlgo is installed in $DIR"
        say "To update it later, run the same command again:  $INSTALL_CMD"
    else
        stop_if_running

        step "Backing up your databases"
        backup_databases

        step "Downloading the latest version"
        download_update

        step "Updating the Python packages"
        sync_packages

        step "Upgrading the databases"
        upgrade_databases

        check_env_file
        say ""
        say "OpenAlgo is up to date in $DIR"
    fi

    start_openalgo
}

main "$@"
