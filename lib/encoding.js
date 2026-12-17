const iconv = require('iconv-lite');

const utf8Strict = new TextDecoder('utf-8', { fatal: true });

function decodeBytes(raw) {
    if (!raw || raw.length === 0) {
        return '';
    }

    // 1. UTF-32 LE / BE (проверяем ДО UTF-16 LE, т.к. первые 2 байта FF FE совпадают)
    if (
        raw.length >= 4 &&
        ((raw[0] === 0xff && raw[1] === 0xfe && raw[2] === 0x00 && raw[3] === 0x00) ||
         (raw[0] === 0x00 && raw[1] === 0x00 && raw[2] === 0xfe && raw[3] === 0xff))
    ) {
        return iconv.decode(raw, 'utf-32');
    }

    // 2. UTF-8 BOM (utf-8-sig)
    if (raw.length >= 3 && raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf) {
        return utf8Strict.decode(raw.subarray(3));
    }

    // 3. UTF-16 LE / BE
    if (
        raw.length >= 2 &&
        ((raw[0] === 0xff && raw[1] === 0xfe) ||
         (raw[0] === 0xfe && raw[1] === 0xff))
    ) {
        return iconv.decode(raw, 'utf-16');
    }

    // 4. Без BOM: строгий UTF-8 -> fallback в cp1251 (iconv-lite сам заменяет битые байты на U+FFFD)
    try {
        return utf8Strict.decode(raw);
    } catch {
        return iconv.decode(raw, 'win1251');
    }
}

module.exports = { decodeBytes };
