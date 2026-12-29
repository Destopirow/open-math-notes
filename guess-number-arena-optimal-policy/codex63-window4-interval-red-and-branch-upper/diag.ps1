param([string]$Name="Triple")
$ErrorActionPreference="Stop"
$dotnet=(Get-Command dotnet).Source
$lib=Split-Path $dotnet
$sd=Get-ChildItem -LiteralPath "$lib\sdk" -Directory | Sort-Object Name -Descending | Select-Object -First 1
$rf=Get-ChildItem -LiteralPath "$lib\packs\Microsoft.NETCore.App.Ref" -Directory | Sort-Object Name -Descending | Select-Object -First 1
$tf=Get-ChildItem -LiteralPath "$($rf.FullName)\ref" -Directory | Select-Object -First 1
$refs=Get-ChildItem -LiteralPath $tf.FullName -Filter '*.dll' | ForEach-Object {"/r:"+$_.FullName}
$env:DOTNET_CLI_TELEMETRY_OPTOUT="1"
$env:DOTNET_NOLOGO="1"
$env:DOTNET_PROCESSOR_COUNT="1"
$env:DOTNET_CLI_HOME=$PWD.Path
$sources=@("$Name.cs")
& $dotnet "$($sd.FullName)\Roslyn\bincore\csc.dll" /noconfig /nologo /debug:portable /optimize+ /parallel- /nostdlib /target:exe "/out:$Name.dll" $refs $sources
if ($LASTEXITCODE) {throw "C# compilation failed"}
$cfg=@{runtimeOptions=@{tfm=$tf.Name;framework=@{name="Microsoft.NETCore.App";version=$rf.Name}}}
$cfg | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath "$Name.runtimeconfig.json" -Encoding utf8

