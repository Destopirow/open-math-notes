$ErrorActionPreference='Stop'
$env:DOTNET_PROCESSOR_COUNT='1'
Add-Type -Path (Join-Path $PSScriptRoot 'RootGreen13.cs')
$expected=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'root-green.txt')
$green=Get-Content -Raw -LiteralPath (Join-Path $PSScriptRoot 'green.json')|ConvertFrom-Json -NoEnumerate
$rows=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'wide11.ask')
if($rows.Count -ne 6 -or $expected.Count -ne 6 -or $green.Count -ne 6){throw 'Six cells expected'}
for($j=0;$j -lt 6;$j++){
 $v=$rows[$j].Split(' ',[StringSplitOptions]::RemoveEmptyEntries);$t=@();$w=@();for($i=2;$i -lt $v.Length;$i+=2){$t+=$v[$i];$w+=[int]$v[$i+1]}
 $s=[RootGreen13]::Solve([string[]]$t,[int[]]$w)
 $actual=$v[0]+' '+$s
 if($actual -ne $expected[$j]){throw "independent transcript mismatch $j"}
 $z=$s.Split(' ');$g=$green[$j];if($v[0] -ne $g[0] -or [long]$z[0] -ne [long]$g[2]){throw 'domain mismatch'}
 if($z[1] -ne (($g[3]|ForEach-Object { $_[0] }) -join ',') -or $z[2] -ne (($g[3]|ForEach-Object { $_[2] }) -join ',')){throw 'maximum/count mismatch'}
 $actual
}
