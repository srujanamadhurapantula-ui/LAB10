$destBase = "c:\Fronteend lab evalution\Experiment-10\Experiment 10\src\pages"

$experiments = @(
    @{ Name = "Experiment2"; Path = "c:\Fronteend lab evalution\Experiemnt 2\Experiment2\src" },
    @{ Name = "Experiment3"; Path = "c:\Fronteend lab evalution\Experiment-3\experiment3\src" },
    @{ Name = "Experiment4"; Path = "c:\Fronteend lab evalution\Experiment4\Experiment 4\src" },
    @{ Name = "Experiment5"; Path = "c:\Fronteend lab evalution\Experiment-5\Experiemnt 5\src" },
    @{ Name = "Experiment6"; Path = "c:\Fronteend lab evalution\Experiment-6\experiment3\src" },
    @{ Name = "Experiment7"; Path = "c:\Fronteend lab evalution\Experiemnt-7\Experiemnt 7\src" },
    @{ Name = "Experiment8"; Path = "c:\Fronteend lab evalution\Experiment 8\Experient 8\src" },
    @{ Name = "ComponentTest2"; Path = "c:\Fronteend lab evalution\ComponentTest2\src" },
    @{ Name = "LabEvaluation"; Path = "c:\Fronteend lab evalution\Lab evalution\src" }
)

foreach ($exp in $experiments) {
    $dest = Join-Path $destBase $exp.Name
    if (-Not (Test-Path $dest)) {
        New-Item -ItemType Directory -Force -Path $dest | Out-Null
    }
    if (Test-Path $exp.Path) {
        Copy-Item -Path "$($exp.Path)\*" -Destination $dest -Recurse -Force
        Write-Host "Copied $($exp.Name)"
    } else {
        Write-Host "Source not found for $($exp.Name): $($exp.Path)"
    }
}
