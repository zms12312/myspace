[System.Environment]::SetEnvironmentVariable("PATH", "D:\project\2026022601\ceshi\node-v20.11.1-win-x64;" + [System.Environment]::GetEnvironmentVariable("PATH", "User"), "User")
Write-Host "Environment variable PATH updated successfully!"
Write-Host "Please restart your terminal for the changes to take effect."