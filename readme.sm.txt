1) В корне проекта 
```gtags.conf
default:\
    :langmap=cpp\:.c.C.cpp.CPP.Cpp.cc.CC.cxx.CXX.h.H.hpp.HPP.hh.HH.hxx.HXX.inl.INL.ipp.IPP.tlh.TLH.tli.TLI:\
    :skip=/BIN/,/TMP/,/DOC/,/REditor/,/TOOLS/,/Deploy/,/MAKE/,/DEALER/,/JC2/,/AgilentICF*/,/VALID/,docs/,.git/,.vs/,*.zip,*.ncb,*.pch,*.ilk,*.pdb,*.obj,*.lib,*.dll,*.exe,*.res,*.suo,*.user:
```

2)

del GTAGS GRTAGS GPATH
gtags -v

3)

global -d ИмяВашегоКлассаИлиФункции
global -r ИмяВашегоКлассаИлиФункции
global -xr ИмяВашегоКлассаИлиФункции

============================

1) В корне gtags-mcp

```test.jsonl
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"0.1"}}}
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search_pattern","arguments":{"pattern":"Искать Само"}}}
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"search_pattern","arguments":{"pattern":"MakeBrowser"}}}

```

2)

node bin\gtags-mcp --dir C:\Work\Amper\Dev.AI < test.jsonl

==========================================

cd c:\Work\njs\opencode
bun run --cwd c:\Work\njs\opencode.dev\packages\cli src/index.ts --standalone C:\Work\njs\gtags-mcp

