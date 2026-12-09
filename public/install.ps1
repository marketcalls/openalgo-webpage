# OpenAlgo installer and updater for Windows
#
#   irm https://openalgo.in/install.ps1 | iex
#
# Run it in PowerShell (Windows PowerShell 5.1 or PowerShell 7). Execution
# policy does not block it: iex runs text, and the script itself only runs
# programs (git, uv, python), never .ps1 files.
#
# The first run installs OpenAlgo in the folder you run the command from, and
# starts it. If that folder is empty, OpenAlgo goes straight into it. If it
# already has other files, OpenAlgo goes into an openalgo folder inside it.
# Run the same command again from that folder to update: it backs up your
# databases, downloads the latest code, updates the Python packages, upgrades
# the databases and starts OpenAlgo again. Your .env file and your databases
# are never replaced.
#
# Optional settings, set in the same PowerShell window before the command:
#   $env:OPENALGO_DIR = 'D:\openalgo'   install into that folder instead of the current one
#   $env:OPENALGO_NO_START = '1'        install or update without starting OpenAlgo
#
# Everything runs inside one script block that closes on the last line, so a
# download that is cut off part way does not run at all. The script never
# calls exit, because that would close the PowerShell window it runs in.

& {
    $RepoUrl = 'https://github.com/marketcalls/openalgo.git'
    $InstallCmd = 'irm https://openalgo.in/install.ps1 | iex'
    $StopMarker = 'OpenAlgoInstallStopped'
    # Native tools such as git write progress to stderr. With 'Stop' that
    # text would end the script, so failures are read from $LASTEXITCODE.
    $ErrorActionPreference = 'Continue'
    $S = @{ Step = 0; Total = 0; Dir = ''; Mode = ''; BackupDir = ''; Stashed = $false }

    function Write-OaLine([string]$Text) { Write-Host $Text }
    function Write-OaOk([string]$Text) { Write-Host "  [OK] $Text" }
    function Write-OaNote([string]$Text) { Write-Host "  [NOTE] $Text" }

    function Write-OaStep([string]$Text) {
        $S.Step++
        Write-Host ''
        Write-Host "[$($S.Step)/$($S.Total)] $Text"
    }

    function Stop-OaInstall {
        param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Lines)
        Write-Host ''
        Write-Host "[ERROR] $($Lines[0])" -ForegroundColor Red
        foreach ($line in ($Lines | Select-Object -Skip 1)) {
            Write-Host "        $line"
        }
        Write-Host ''
        throw $StopMarker
    }

    function Test-OaCommand([string]$Name) {
        return [bool](Get-Command $Name -CommandType Application -ErrorAction SilentlyContinue)
    }

    function Update-OaPath {
        $parts = @(
            [Environment]::GetEnvironmentVariable('Path', 'Machine'),
            [Environment]::GetEnvironmentVariable('Path', 'User'),
            $env:Path
        ) | Where-Object { $_ }
        $env:Path = $parts -join ';'
    }

    function Confirm-OaGit {
        if (-not (Test-OaCommand 'git') -and (Test-OaCommand 'winget')) {
            Write-OaLine '  Git is not installed. Installing it with winget (Windows may ask for permission)...'
            & winget install --id Git.Git --exact --source winget --accept-package-agreements --accept-source-agreements
            Update-OaPath
            $gitCmd = Join-Path $env:ProgramFiles 'Git\cmd'
            if (-not (Test-OaCommand 'git') -and (Test-Path -LiteralPath (Join-Path $gitCmd 'git.exe'))) {
                $env:Path = "$gitCmd;$env:Path"
            }
        }
        if (-not (Test-OaCommand 'git')) {
            Stop-OaInstall 'Git is not installed.' `
                'Install it from https://git-scm.com/download/win, then open a new PowerShell window' `
                'and run the install command again:' `
                $InstallCmd
        }
        Write-OaOk (& git --version)
    }

    # The folders uv's own installer puts it in, in the installer's order.
    function Get-OaUvDirs {
        $dirs = @()
        if ($env:UV_INSTALL_DIR) { $dirs += $env:UV_INSTALL_DIR }
        if ($env:XDG_BIN_HOME) { $dirs += $env:XDG_BIN_HOME }
        if ($env:XDG_DATA_HOME) { $dirs += (Join-Path $env:XDG_DATA_HOME '..\bin') }
        $dirs += (Join-Path $HOME '.local\bin')
        $dirs += (Join-Path $HOME '.cargo\bin')
        return $dirs
    }

    # Puts the first of those folders that holds uv at the front of PATH.
    function Use-OaInstalledUv {
        foreach ($dir in (Get-OaUvDirs)) {
            if (Test-Path -LiteralPath (Join-Path $dir 'uv.exe')) {
                $env:Path = "$dir;$env:Path"
                return $true
            }
        }
        return $false
    }

    function Confirm-OaUv {
        if (-not (Test-OaCommand 'uv')) {
            [void](Use-OaInstalledUv)
        }
        if (-not (Test-OaCommand 'uv')) {
            Write-OaLine '  uv is not installed. Installing it (it sets up Python for OpenAlgo)...'
            & powershell -NoProfile -ExecutionPolicy ByPass -Command '[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor 3072; irm https://astral.sh/uv/install.ps1 | iex'
            # Use the copy just installed, even if an older one is on PATH;
            # otherwise pick up the PATH the installer saved for new windows.
            if (-not (Use-OaInstalledUv)) {
                Update-OaPath
            }
        }
        if (-not (Test-OaCommand 'uv')) {
            Stop-OaInstall 'uv could not be installed.' `
                'Install it by following https://docs.astral.sh/uv/getting-started/installation/' `
                'and then run the install command again:' `
                $InstallCmd
        }
        Write-OaOk (& uv --version)
    }

    function Test-OaOpenAlgoDir([string]$Path) {
        return (Test-Path -LiteralPath (Join-Path $Path '.git')) -and
            (Test-Path -LiteralPath (Join-Path $Path 'app.py')) -and
            (Test-Path -LiteralPath (Join-Path $Path 'upgrade'))
    }

    function Test-OaDirEmpty([string]$Path) {
        if (-not (Test-Path -LiteralPath $Path)) {
            return $false
        }
        $item = Get-ChildItem -LiteralPath $Path -Force -ErrorAction SilentlyContinue | Select-Object -First 1
        return -not $item
    }

    function Select-OaMode {
        $here = (Get-Location).ProviderPath
        if ($here.Length -gt 3) {
            $here = $here.TrimEnd('\')
        }
        $dir = $env:OPENALGO_DIR
        if (-not $dir) {
            if (Test-OaOpenAlgoDir $here) {
                $dir = $here
            }
            elseif (Test-OaOpenAlgoDir (Join-Path $here 'openalgo')) {
                $dir = Join-Path $here 'openalgo'
            }
            elseif (Test-OaDirEmpty $here) {
                $dir = $here
            }
            else {
                $dir = Join-Path $here 'openalgo'
            }
        }
        $dir = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($dir)
        if ($dir.Length -gt 3) {
            $dir = $dir.TrimEnd('\')
        }
        $S.Dir = $dir
        if (Test-Path -LiteralPath (Join-Path $dir '.git')) {
            if (-not (Test-OaOpenAlgoDir $dir)) {
                Stop-OaInstall "$dir is a git folder, but not an OpenAlgo install." `
                    'Move or rename that folder, then run the install command again from this folder:' `
                    $InstallCmd
            }
            $S.Mode = 'update'
            $S.Total = 5
        }
        elseif ((Test-Path -LiteralPath $dir) -and (Get-ChildItem -LiteralPath $dir -Force -ErrorAction SilentlyContinue | Select-Object -First 1)) {
            Stop-OaInstall "$dir already exists and is not an OpenAlgo install." `
                'Move or rename that folder, then run the install command again from this folder:' `
                $InstallCmd
        }
        else {
            $S.Mode = 'install'
            $S.Total = 3
        }
    }

    # Returns the value of a KEY='value' line in .env, without quotes.
    function Get-OaEnvValue([string]$Key) {
        $file = Join-Path $S.Dir '.env'
        if (-not (Test-Path -LiteralPath $file)) {
            return $null
        }
        foreach ($line in (Get-Content -LiteralPath $file)) {
            if ($line -match ('^\s*' + [regex]::Escape($Key) + '\s*=\s*[''"]?([^''"#\s]*)')) {
                return $Matches[1]
            }
        }
        return $null
    }

    function Get-OaPort {
        $port = Get-OaEnvValue 'FLASK_PORT'
        if ($port -match '^\d+$') {
            return [int]$port
        }
        return 5000
    }

    function Test-OaPortInUse([int]$Port) {
        $client = New-Object System.Net.Sockets.TcpClient
        try {
            $client.Connect('127.0.0.1', $Port)
            return $true
        }
        catch {
            return $false
        }
        finally {
            $client.Close()
        }
    }

    # True when a Python from this install's .venv is running.
    function Test-OaRunning {
        $venv = (Join-Path $S.Dir '.venv\').ToLowerInvariant()
        $procs = Get-CimInstance Win32_Process -Filter "Name = 'python.exe' OR Name = 'pythonw.exe'" -ErrorAction SilentlyContinue
        foreach ($proc in $procs) {
            $exe = "$($proc.ExecutablePath)".ToLowerInvariant()
            $cmd = "$($proc.CommandLine)".ToLowerInvariant()
            if ($exe.StartsWith($venv) -or $cmd.Contains($venv)) {
                return $true
            }
        }
        return $false
    }

    function Assert-OaStopped {
        $port = Get-OaPort
        if (Test-OaRunning) {
            Stop-OaInstall "OpenAlgo is running from $($S.Dir)." `
                'Stop it first (press Ctrl+C in the window where it runs), then run the install command again:' `
                $InstallCmd
        }
        if (Test-OaPortInUse $port) {
            Stop-OaInstall "Another program is using port $port, which OpenAlgo runs on." `
                'If that is OpenAlgo, stop it first (press Ctrl+C in the window where it runs),' `
                'then run the install command again:' `
                $InstallCmd
        }
    }

    function Backup-OaDatabases {
        $dbDir = Join-Path $S.Dir 'db'
        $files = @(Get-ChildItem -LiteralPath $dbDir -File -ErrorAction SilentlyContinue |
            Where-Object { $_.Name -match '\.(db|db-wal|duckdb|duckdb\.wal)$' })
        if ($files.Count -eq 0) {
            Write-OaOk 'No databases yet, so there is nothing to back up.'
            return
        }
        $backup = Join-Path $dbDir ('backup_' + (Get-Date -Format 'yyyyMMdd_HHmmss'))
        try {
            New-Item -ItemType Directory -Path $backup -ErrorAction Stop | Out-Null
            foreach ($file in $files) {
                Copy-Item -LiteralPath $file.FullName -Destination $backup -ErrorAction Stop
            }
        }
        catch {
            Stop-OaInstall 'Your databases could not be backed up, so nothing has been changed.' `
                "($($_.Exception.Message))" `
                'Check that the disk has free space, then run the install command again:' `
                $InstallCmd
        }
        $S.BackupDir = $backup
        Write-OaOk "Backed up $($files.Count) database file(s) to $backup"
    }

    function Update-OaCode {
        $dir = $S.Dir
        $before = & git -C $dir rev-parse --short HEAD
        $changes = & git -C $dir status --porcelain --untracked-files=no
        if ($changes) {
            $stamp = Get-Date -Format 'yyyyMMdd_HHmmss'
            & git -C $dir stash push -q -m "before OpenAlgo update $stamp"
            if ($LASTEXITCODE -ne 0) {
                Stop-OaInstall "Could not set your changes to OpenAlgo's files aside." 'Nothing has been updated.'
            }
            $S.Stashed = $true
            Write-OaNote "Your changes to OpenAlgo's own files were set aside."
            Write-OaNote "To bring them back, run: git -C `"$dir`" stash pop"
        }
        & git -C $dir pull --ff-only
        if ($LASTEXITCODE -ne 0) {
            if ($S.Stashed) {
                Stop-OaInstall 'Could not download the latest code.' `
                    'Check your internet connection, then run the install command again.' `
                    "Your changes were set aside; bring them back with: git -C `"$dir`" stash pop"
            }
            Stop-OaInstall 'Could not download the latest code.' `
                'Check your internet connection, then run the install command again.'
        }
        $after = & git -C $dir rev-parse --short HEAD
        if ($before -eq $after) {
            Write-OaOk "Already up to date ($after)"
        }
        else {
            Write-OaOk "Updated $before to $after"
        }
    }

    function Sync-OaPackages {
        Push-Location -LiteralPath $S.Dir
        try {
            & uv sync
            $code = $LASTEXITCODE
        }
        finally {
            Pop-Location
        }
        if ($code -ne 0) {
            Stop-OaInstall 'Could not install the Python packages OpenAlgo needs.' `
                'Check your internet connection, then run the install command again:' `
                $InstallCmd
        }
        Write-OaOk 'Python packages are ready.'
    }

    function Update-OaDatabases {
        $dbFiles = @(Get-ChildItem -LiteralPath (Join-Path $S.Dir 'db') -Filter '*.db' -File -ErrorAction SilentlyContinue)
        if ($dbFiles.Count -eq 0) {
            Write-OaOk 'No databases yet. OpenAlgo creates them when it first starts.'
            return
        }
        if (-not (Test-Path -LiteralPath (Join-Path $S.Dir 'upgrade\migrate_all.py'))) {
            Write-OaNote 'No database upgrade script was found, so this step was skipped.'
            return
        }
        Push-Location -LiteralPath $S.Dir
        try {
            & uv run upgrade/migrate_all.py
            $code = $LASTEXITCODE
        }
        finally {
            Pop-Location
        }
        if ($code -ne 0) {
            Stop-OaInstall 'The database upgrade did not finish, so OpenAlgo was not started.' `
                "Your databases were backed up to $($S.BackupDir) before the update." `
                'Ask for help in the OpenAlgo community: https://openalgo.in/discord'
        }
        Write-OaOk 'Databases are up to date.'
    }

    function Assert-OaEnvFile {
        if (Test-Path -LiteralPath (Join-Path $S.Dir '.env')) {
            return
        }
        $dbFiles = @(Get-ChildItem -LiteralPath (Join-Path $S.Dir 'db') -Filter '*.db' -File -ErrorAction SilentlyContinue)
        if ($dbFiles.Count -gt 0) {
            Stop-OaInstall 'This install has databases but no .env file, so OpenAlgo was not started.' `
                "Restore your .env from a backup into $($S.Dir), then start OpenAlgo." `
                'A new .env would carry new security keys and make your saved password,' `
                'API key and broker keys unreadable.'
        }
    }

    function Start-OaBrowserWhenReady([string]$Url, [int]$Port) {
        $code = @'
for ($i = 0; $i -lt 180; $i++) {
    $c = New-Object System.Net.Sockets.TcpClient
    try { $c.Connect('127.0.0.1', OA_PORT); $c.Close(); Start-Sleep -Seconds 1; Start-Process 'OA_URL'; break }
    catch { $c.Close(); Start-Sleep -Seconds 1 }
}
'@
        $code = $code.Replace('OA_PORT', [string]$Port).Replace('OA_URL', $Url)
        $encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($code))
        Start-Process -FilePath 'powershell' -WindowStyle Hidden `
            -ArgumentList '-NoProfile', '-ExecutionPolicy', 'ByPass', '-EncodedCommand', $encoded
    }

    function Start-OaApp {
        $port = Get-OaPort
        $url = "http://127.0.0.1:$port"
        $startCmd = "cd `"$($S.Dir)`"; uv run app.py"
        if ($env:OPENALGO_NO_START -eq '1') {
            Write-OaLine ''
            Write-OaLine "To start OpenAlgo, run in PowerShell:  $startCmd"
            Write-OaLine "Then open $url in your browser."
            return
        }
        if (Test-OaPortInUse $port) {
            Write-OaLine ''
            Write-OaNote "Port $port is already in use, so OpenAlgo was not started."
            Write-OaLine "  To start it later, run in PowerShell:  $startCmd"
            return
        }
        Write-OaLine ''
        Write-OaLine "Starting OpenAlgo at $url"
        Write-OaLine 'Keep this window open while you use OpenAlgo. Press Ctrl+C to stop it.'
        Write-OaLine "To start it again later, run in PowerShell:  $startCmd"
        Write-OaLine ''
        Start-OaBrowserWhenReady $url $port
        Push-Location -LiteralPath $S.Dir
        try {
            & uv run app.py
        }
        finally {
            Pop-Location
        }
    }

    function Invoke-OaMain {
        [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
        Select-OaMode
        Write-OaLine ''
        if ($S.Mode -eq 'install') {
            Write-OaLine "Installing OpenAlgo into $($S.Dir)"
        }
        else {
            Write-OaLine "Updating OpenAlgo in $($S.Dir)"
        }

        Write-OaStep 'Checking for Git and uv'
        Confirm-OaGit
        Confirm-OaUv

        if ($S.Mode -eq 'install') {
            Write-OaStep 'Downloading OpenAlgo'
            $parent = Split-Path -Parent $S.Dir
            if ($parent -and -not (Test-Path -LiteralPath $parent)) {
                New-Item -ItemType Directory -Path $parent -Force | Out-Null
            }
            & git clone --filter=blob:none $RepoUrl $S.Dir
            if ($LASTEXITCODE -ne 0) {
                Stop-OaInstall 'The download failed.' `
                    'Check your internet connection, then run the install command again:' `
                    $InstallCmd
            }
            Write-OaOk "Downloaded into $($S.Dir)"

            Write-OaStep 'Installing Python and the packages OpenAlgo needs'
            Sync-OaPackages

            Write-OaLine ''
            Write-OaLine "OpenAlgo is installed in $($S.Dir)"
            Write-OaLine "To update it later, run the same command again:  $InstallCmd"
        }
        else {
            Assert-OaStopped

            Write-OaStep 'Backing up your databases'
            Backup-OaDatabases

            Write-OaStep 'Downloading the latest version'
            Update-OaCode

            Write-OaStep 'Updating the Python packages'
            Sync-OaPackages

            Write-OaStep 'Upgrading the databases'
            Update-OaDatabases

            Assert-OaEnvFile
            Write-OaLine ''
            Write-OaLine "OpenAlgo is up to date in $($S.Dir)"
        }

        Start-OaApp
    }

    try {
        Invoke-OaMain
    }
    catch {
        if ("$($_.Exception.Message)" -ne $StopMarker) {
            Write-Host ''
            Write-Host "[ERROR] $($_.Exception.Message)" -ForegroundColor Red
            Write-Host '        Run the install command again, or ask for help at https://openalgo.in/discord'
            Write-Host ''
        }
    }
}
