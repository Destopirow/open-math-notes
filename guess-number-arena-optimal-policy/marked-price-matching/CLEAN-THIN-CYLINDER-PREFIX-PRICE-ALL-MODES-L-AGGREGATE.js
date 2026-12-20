'use strict';
const old4=21623260521407n,old7=21638060657196n,OLD=11n*645120n,d=660000n/11n;
const grouped={1:5765760n,2:6209280n,3:6226560n,4:6410880n,5:6606720n,6:6652800n,7:6900480n,8:6612480n,9:6209280n};
const l4=old4-d*(OLD-6410880n);
const maxL7=6652800n;
if(OLD-4n*330912n>maxL7||Object.values(grouped).slice(0,6).some(x=>x>maxL7))throw Error('L7 partition');
const l7=old7-d*(OLD-maxL7);
console.log(JSON.stringify({l4:String(l4),l7:String(l7)}));
