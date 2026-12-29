// ZIP32 writer shared in form with the knowledge library. Store DOCX and originals unchanged.
(() => {
'use strict';
const zipNameEncoder = new TextEncoder();

function fitZipName(value, bytes) {
  let result="";
  for (const character of value) {
    bytes-=zipNameEncoder.encode(character).length;
    if (bytes<0) break;
    result+=character;
  }
  return result;
}

function cleanZipName(value, fallback) {
  const clean=String(value||"").normalize("NFC").replace(/[\\/:*?"<>|\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/g,"_").replace(/^[ .]+|[ .]+$/g,"") || fallback;
  return /^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(clean)?"_"+clean:clean;
}

function uniqueZipPath(directory, proposed, used) {
  const safe=cleanZipName(proposed,"未命名文件");
  const dot=safe.lastIndexOf(".");
  const extension=dot>0&&safe.length-dot<=16?safe.slice(dot):"";
  const stem=extension?safe.slice(0,dot):safe;
  for (let index=1;;index++) {
    const suffix=(index===1?"":"（"+index+"）")+extension;
    const path=directory+"/"+fitZipName(stem,200-zipNameEncoder.encode(suffix).length)+suffix;
    const key=path.toLowerCase();
    if (!used.has(key)) { used.add(key); return path; }
  }
}

async function buildZip(entries) {
  const max32=0xfffffffe, chunkSize=1024*1024;
  if (entries.length>0xfffe) throw Error("文件太多，无法打包成 ZIP。");
  const checksumTable=Uint32Array.from({length:256},(_,index)=>{
    let crc=index;
    for(let i=0;i<8;i++)crc=((crc>>>1)^((crc&1)?0xedb88320:0))>>>0;
    return crc;
  });
  const locals=[],central=[];
  let offset=0,centralSize=0;
  function header(signature,size) {
    const data=new Uint8Array(size),v=new DataView(data.buffer);
    v.setUint32(0,signature,true);
    return {data,u16:(at,value)=>v.setUint16(at,value,true),u32:(at,value)=>v.setUint32(at,value,true)};
  }
  for (const {path,blob,added} of entries) {
    const name=zipNameEncoder.encode(path),size=blob.size;
    if (name.length>0xffff||offset+30+name.length+size+centralSize+46+name.length+22>max32) throw Error("文件总量过大，无法打包成 ZIP。");
    let checksum=0xffffffff;
    for (let start=0;start<size;start+=chunkSize) {
      const bytes=new Uint8Array(await blob.slice(start,start+chunkSize).arrayBuffer());
      for (const byte of bytes) checksum=(checksum>>>8)^checksumTable[(checksum^byte)&255];
    }
    checksum=(checksum^0xffffffff)>>>0;
    const candidate=new Date(added||Date.now());
    const date=candidate.getFullYear()>=1980&&candidate.getFullYear()<=2107?candidate:new Date(1980,0,1);
    const dosTime=(date.getHours()<<11)|(date.getMinutes()<<5)|(date.getSeconds()>>1);
    const dosDate=((date.getFullYear()-1980)<<9)|((date.getMonth()+1)<<5)|date.getDate();

    // ZIP32, stored entries with UTF-8 names. The original blobs remain chunked.
    const local=header(0x04034b50,30+name.length);
    local.u16(4,20); local.u16(6,0x0800); local.u16(10,dosTime); local.u16(12,dosDate);
    local.u32(14,checksum); local.u32(18,size); local.u32(22,size); local.u16(26,name.length);
    local.data.set(name,30);
    const item=header(0x02014b50,46+name.length);
    item.u16(4,20); item.u16(6,20); item.u16(8,0x0800); item.u16(12,dosTime); item.u16(14,dosDate);
    item.u32(16,checksum); item.u32(20,size); item.u32(24,size); item.u16(28,name.length); item.u32(42,offset);
    item.data.set(name,46);
    locals.push(local.data,blob);
    central.push(item.data);
    offset+=local.data.length+size;
    centralSize+=item.data.length;
  }
  const end=header(0x06054b50,22);
  end.u16(8,entries.length); end.u16(10,entries.length); end.u32(12,centralSize); end.u32(16,offset);
  return new Blob([...locals,...central,end.data],{type:"application/zip"});
}

async function saveArchive(files,name) {
  const used=new Set();
  const items=files.map(({folder,name,blob})=>({
    path:uniqueZipPath(folder,name,used),blob
  }));
  const zip=await buildZip(items);
  window.reportActions.download(zip,fitZipName(cleanZipName(name,'审查稿件'),190)+'.zip');
}
window.saveQualityArchive=saveArchive;
})();
