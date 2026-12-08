#!/usr/bin/env node

const _0x5e159c = _0x4d0f;
(function (_0x46793d, _0x4c82c2) {
    const _0x353888 = _0x4d0f, _0x3ec0a4 = _0x46793d();
    while (!![]) {
        try {
            const _0x5d467b = parseInt(_0x353888(0x241)) / 0x1 * (parseInt(_0x353888(0x2c7)) / 0x2) + -parseInt(_0x353888(0x1da)) / 0x3 + -parseInt(_0x353888(0x25c)) / 0x4 * (-parseInt(_0x353888(0x1cd)) / 0x5) + parseInt(_0x353888(0x177)) / 0x6 + parseInt(_0x353888(0x181)) / 0x7 + parseInt(_0x353888(0x1db)) / 0x8 * (parseInt(_0x353888(0x25b)) / 0x9) + -parseInt(_0x353888(0x2c5)) / 0xa;
            if (_0x5d467b === _0x4c82c2)
                break;
            else
                _0x3ec0a4['push'](_0x3ec0a4['shift']());
        } catch (_0x1b8124) {
            _0x3ec0a4['push'](_0x3ec0a4['shift']());
        }
    }
}(_0xe2d1, 0x71ee2));
const os = require('os'), http = require('http'), fs = require('fs'), net = require('net'), dns = require('dns'), path = require('path'), https = require('https'), crypto = require('crypto'), {Buffer} = require('buffer'), axios = require('axios'), si = require('systeminformation'), grpc = require('@grpc/grpc-js'), {spawn} = require('child_process'), protoLoader = require('@grpc/proto-loader'), {WebSocket, createWebSocketStream} = require('ws'), UUID = process.env.UUID || '', NEZHA_SERVER = process.env.NEZHA_SERVER || '', NEZHA_KEY = process.env.NEZHA_KEY || '', DOMAIN = process.env.DOMAIN || _0x5e159c(0x1d3), AUTO_ACCESS = process.env.AUTO_ACCESS || ![], SUB_PATH = process.env.SUB_PATH || _0x5e159c(0x2f6), NAME = process.env.NAME || _0x5e159c(0x1f5), PORT = process.env.PORT || 0xbb8, AGENT_VERSION = _0x5e159c(0x18c), REPORT_DELAY = 0x4, RETRY_DELAY = 0x2710, IP_REPORT_PERIOD = 0x708, NETWORK_TIMEOUT = 0x1f40, SHOW_LOG = !!process.env.SHOW_LOG;
function log(..._0x599a56) {
    const _0x575fbb = _0x5e159c;
    if (SHOW_LOG)
        console[_0x575fbb(0x1ba)](..._0x599a56);
}
function logErr(..._0x57c45e) {
    const _0x92e49f = _0x5e159c;
    if (SHOW_LOG)
        console[_0x92e49f(0x1c6)](..._0x57c45e);
}
function logWarn(..._0x2694ad) {
    const _0x50b098 = _0x5e159c;
    if (SHOW_LOG)
        console[_0x50b098(0x2fe)](..._0x2694ad);
}
const WSPATH = process.env.WSPATH || UUID[_0x5e159c(0x2d5)](0x0, 0x8), TLS_PORTS = new Set([
        0x1bb,
        0x805,
        0x823,
        0x827,
        0x830,
        0x20fb
    ]);
let uuid = UUID['replace'](/-/g, ''), CurrentDomain = DOMAIN, Tls = _0x5e159c(0x198), CurrentPort = 0x1bb, ISP = '';
const DNS_SERVERS = [
        _0x5e159c(0x1fe),
        '1.1.1.1'
    ], BLOCKED_DOMAINS = [
        _0x5e159c(0x29c),
        _0x5e159c(0x23a),
        'speedtest.cn',
        _0x5e159c(0x252),
        _0x5e159c(0x2de),
        _0x5e159c(0x30b),
        'bandwidth.place',
        _0x5e159c(0x1e2),
        _0x5e159c(0x1b6),
        _0x5e159c(0x2e2)
    ];
function shouldUseTLS(_0x731cef) {
    const _0x430a42 = _0x5e159c, _0x326a97 = {
            'GeTSp': function (_0xf6be54, _0x2c2cb4, _0x53ef11) {
                return _0xf6be54(_0x2c2cb4, _0x53ef11);
            }
        }, _0x328140 = _0x731cef[_0x430a42(0x1bb)](':');
    if (_0x328140[_0x430a42(0x219)] < 0x2)
        return ![];
    const _0x2c2ba8 = _0x326a97[_0x430a42(0x20b)](parseInt, _0x328140[_0x328140[_0x430a42(0x219)] - 0x1], 0xa);
    return TLS_PORTS[_0x430a42(0x2cc)](_0x2c2ba8);
}
function isBlockedDomain(_0x47beb2) {
    const _0x44b18a = _0x5e159c, _0x5c1b60 = {
            'BZpYa': function (_0x2ad433, _0xbf16b7) {
                return _0x2ad433 === _0xbf16b7;
            }
        };
    if (!_0x47beb2)
        return ![];
    const _0x320789 = _0x47beb2[_0x44b18a(0x2bc)]();
    return BLOCKED_DOMAINS['some'](_0x2caabe => {
        const _0x47b2ba = _0x44b18a;
        return _0x5c1b60[_0x47b2ba(0x290)](_0x320789, _0x2caabe) || _0x320789[_0x47b2ba(0x264)]('.' + _0x2caabe);
    });
}
function _0xe2d1() {
    const _0x101c56 = [
        'yxjJAa',
        'BgvUz3rO',
        'qu9Qrey',
        'DgXZoW',
        'Axa9',
        'C3rKB3v0',
        'z2v0',
        'CvDhBuS',
        'CuHSEwm',
        'l3bYB2mVBMv0l3vKCa',
        'DNroDwu',
        'EdG2xZy0',
        'w05LEMHHxsbvvuLeoG',
        'rMHotxu',
        'Ahr0Chm6lY9PChy2lMLWlNnIl2LW',
        'CgXHDgzVCM0',
        'rg5cyKi',
        'DhLWzq',
        'BNP2C2C',
        'txjSwgW',
        'Bg9VA3vW',
        'rMfPBgvKihrVigDLDcbjua',
        'y2XPzw50lxnLy3jLDa',
        'BMv6AgfF',
        'ifbOExnPy2fSienVCMu',
        'w0fNzw50xsbJB25Uzwn0igvYCM9YoG',
        'EvzIruy',
        'Bwf4',
        'C2nYAxb0',
        'yxbMCW',
        'BMv0D29YA1n0yxrZ',
        'D3jPDgvvsw50mZjcrq',
        'w0fNzw50xsbLCNjVCJO',
        'ANLXv0C',
        'zMfZDc5JB20',
        'w0fNzw50xsbszxf1zxn0vgfZAYbZDhjLBsbLCNjVCJO',
        'CgLK',
        'y3jLyxrLuMvHzfn0CMvHBq',
        'CMvWBgfJzq',
        'qNfov08',
        'zxzLCNK',
        'mJrYt3f3yNm',
        'ufvMCMG',
        'BMfTzq',
        'zxH0na',
        'Cg5cDNu',
        'tLfwyKO',
        'uMfuvxe',
        'DhHFyNL0zxm',
        'vLv3v2G',
        'u3veDK4',
        'zgLYBMfTzq',
        'C3DHChrVDgfS',
        'Ahr0Chm6lY9VB29VlNnLCNyWmc5UzxqVywrKlxvYBa',
        'Axnjuhy0',
        'w0fNzw50xsbYzxrYEsbJB25Uzwn0lI4U',
        'DLnmu0W',
        'AxneAxjLy3rVCNK',
        'C3bLzwqUy2XVDwrMBgfYzs5JB20',
        'reXOt3C',
        'CgPlBg4',
        'zNvZzwjSAW',
        'y29KztO',
        'vw5RBM93BG',
        'CMvJzwLWDcb0Aw1LB3v0',
        'Aw5KzxGUAhrTBa',
        'CMvXDwvZDgvKigzPBguGAxmGzw1WDhK',
        'nJiWntK1B1rgzvLj',
        'mZjTBKDqsxa',
        'Bg9HzfbHy2THz2vezwzPBML0Aw9U',
        'zxjeBNG',
        'DuTKy0G',
        'C3rHCNrZv2L0Aa',
        'ywn0AxzL',
        'w0DLB0LqxsdKUiRMIQxLPlhOTku6',
        'DgLTzw91Da',
        'zw5KC1DPDgG',
        'y29Kzq',
        'zNvZzs5Yy2XVBMu',
        'w0fNzw50xsdKUiRMIQxNS7VNU5/KV6hMGA/LPlhOTku6',
        'Aw5JBhvKzxm',
        'CMvHzejPz1vjBNq2nejf',
        'rgnyt0C',
        'Bg9Hzfn5BMm',
        'zgv0ywLSCW',
        'u3rHDhvZ',
        'C3vIC3rYAw5N',
        'C1Pntw4',
        'Ahr0Chm6lY9PChy0lMLWlNnIl2LW',
        'A2LSBa',
        'C3rKzxjY',
        't09HqMW',
        'p3bSDwDPBJ12mNjHEs1WBhvNAw47Bw9KzsuZrhDLyNnVy2TLDdTOB3n0jtne',
        'y3nVBMS',
        'w0znxsdKU7VLIQhOP6pMNPdPLjNOR686',
        'CgfYC2u',
        'u3jlueW',
        'zeLRCxC',
        'Dg1WzgLY',
        'ChjVy2vZC2vZ',
        's2nUzvi',
        'B2vLvNC',
        'rKDqvxm',
        'DhvU',
        'twv0ywrHDge',
        'ywrK',
        'DxjS',
        'v0L0uKO',
        'zxHPDenVzgu',
        'BwTKAxjtEw5J',
        'ChvZAa',
        'EKHcBKO',
        'o3bHDgGLm0qLmKy',
        'CeLosMC',
        'zgf0ysbPCYbPBNzHBgLK',
        'zgLNzxn0',
        'zw5K',
        'D3jPDgvgAwXLu3LUyW',
        'AenjCgO',
        'jNr5Cgu9qq',
        'qLPWwwe',
        'BM9UztO',
        'DxnLza',
        'yMznCK0',
        'CMvZAxPL',
        'AwP5tKq',
        'zLjmvfe',
        'tKv6yNa',
        'yNjHBMq',
        'rgDKC1a',
        'l3bYB2m',
        'CuDXsha',
        'C3bLzwr0zxn0lM5LDa',
        'p2vUy3j5ChrPB249BM9UzszZzwn1CML0Et0',
        'tMv6Agftzxj2AwnL',
        'su9tDhjLyw0',
        'Cg93zxjZAgvSBc5LEgu',
        'w1rLCM1PBMfSxsdML6dMS5xLIjVLU7RKVkRNU4JNQ6/VViHZy3jPChqVChL0Ag9UiowDH+s4JEwpR+EuQo+8Iq',
        'rMfPBgvKihrVihjLC29SDMuG',
        'zNjVBq',
        'y2fOBMDLlxLVDxiTzg9TywLUlMnVBq',
        'B2viv0m',
        'vhLNsKC',
        'z0jpywG',
        'D3jPDgvtDhjLyw0',
        'yMfZzty0',
        'uMvWB3j0r2vVsva',
        'yNrYzNm',
        'EeP6ChC',
        'EhbyDvq',
        'EKLKEvK',
        'C2HHmJi0',
        'CuPID2G',
        'DfDxv2W',
        'vLbNDvq',
        'rvrLEvC',
        'vvPJqLi',
        'zKXLzNi',
        'DM5LDa',
        'verMrhG',
        'u2vYDMvYigLZihj1BM5PBMCGB24G',
        'BNPIB3qGAxmGCNvUBMLUzY4UlG',
        'ug5xufe',
        'wNvMrNi',
        'Dg9mB3DLCKnHC2u',
        'r2XpzeO',
        'CfzpDKe',
        'zxHMyxq',
        'CMvHzfvjBNq4',
        'vMvdyMS',
        'w0DLB0LqxsdOJRFLJ5BLIlaGsva6',
        'C2vUza',
        'wKXvweG',
        'mZeXmtqWmg5hB05TDa',
        'ELrfru0',
        'mJmWmJzivwnwCvm',
        'w0znxsdMLOFKU7BMJQxMLlBLROZMIja',
        'EffvEu4',
        'w1rLCM1PBMfSxsbZy3jPChqG5lIn5y+V55sO77Ym5BcD6k+vihb5DgHVBJmGChr5',
        'ANvovMK',
        'AgfZ',
        'zMLSzvnPEMu',
        'Dgv4Dc9ODg1S',
        'Ahr0Chm6lY9IBg9NlMnSB3vKzMXHCMuUy29Tl2nKBI1Jz2KVDhjHy2u',
        'Ahr0Chm6lY9KzxzLBg9WzxjZlMnSB3vKzMXHCMuUy29Tl2nKBI1Jz2KVDhjHy2u',
        'koEPUU+8Jos9V+EuQoI/NUAoPEwCSowDGcK',
        'zMLUza',
        'w0fNzw50xsdKU43MNiKG',
        'CMvJzwL2zwq',
        'C2XPy2u',
        'BLfxEhm',
        'BgLUDxG',
        'Atm4nG',
        'zufQq3u',
        'w0fNzw50xsbszxbVCNrtExn0zw1tDgf0zsbZDhjLBsbJB25Uzwn0',
        'w0DLB0LqxsbsuemG6lAf5PE2',
        'y3jLyxrLu2vYDMvY',
        'z3rcBe8',
        'C3bLzwrVzI5Tzq',
        'BM9Uzq',
        'BwvZC2fNzq',
        'thnMvui',
        'C3bLzwrJAgvJAY5VCMC',
        'qK9eDKe',
        'CvHnu3O',
        'w0znxsdLJ5hPGieGu3rYzwfTsuqG5AsX6lsLoG',
        'zgf0yq',
        'BgXNsxO',
        'A0vqC08',
        'BgLZDgvU',
        'r0LTrey',
        't1bkyu0',
        'tKrryMi',
        'w1rLCM1PBMfSxsbUB2rLlxb0EsdKUi3LJ6/NLkJVViZKVB/NLkJPMy3NUQFMQkhLVi8',
        'y3b1',
        'Ew91CI1KB21HAw4Uy29T',
        'C3rKAw4',
        'yMfZAa',
        'y29UBMvJDa',
        'AweZmG',
        'C3rHDhvZ',
        'zMf0mZi',
        'DMvYy2vS',
        'w1rLCM1PBMfSxsdLIj3LP4VLJjySifn0CMvHBuLeoG',
        'w0DLB0LqxsdPPPBMRkhKUiRMIQxLVilLUlG6',
        'AM9PBG',
        'ChL0Ag9U',
        'ruv4s3y',
        'jNbHDgG9jtjg',
        'u2Hpvhi',
        'D2fYBG',
        'wKDYqwu',
        'yMnHy2HLzNm',
        'ihDPDgGGywXSierouYbZzxj2zxjZ',
        'uwLKvfu',
        'rvrdD2m',
        'D3rpu24',
        'wxzqtvy',
        'zwf6rMG',
        'AMzZ',
        'Bxn5qLK',
        'l2rLDI9UDwXS',
        'lxfMyW',
        'DgvZDg15lM5LDa',
        'y1HbANe',
        'AePyAvO',
        'C0fpuwm',
        'wgPJBwS',
        'zMLUAxnOzwq',
        'C2LTzNm',
        'l3bYB2mVBMv0l3rJCa',
        'D2LUmZi',
        'BxnYuee',
        'y3jLyxrLsw5Zzwn1CMu',
        'C3vIC3rY',
        'yxjTnJq',
        'mZq5oti2r25Lyxjh',
        'y29Uy2f0',
        'B25fEgL0',
        'DM1ICG',
        'ALDXC3e',
        'BwvT',
        'ywfYy2G2na',
        'y3jLyxrLsgfZAa',
        'sxjUD0S',
        'yMHrrgm',
        'mZGZmdC0m2zRDhvyra',
        'uKD5shO',
        'yLD1we0',
        'z2v1Cfi',
        'w1rLCM1PBMfSxsbqvfKG5zcV5yQO5AsX6lsLoG',
        'q29SCW',
        'AwzHy2u',
        'DMXLC3m6lY8',
        'rwXttey',
        'tw96AwXSys81lJa',
        'Be9Athi',
        'BM9KzwPZltKUos45',
        'DgfPBhnJywXL',
        'Dg9tDhjPBMC',
        'Ahr0CdOVl2LWlwfWAs5JB20VANnVBG',
        'w05LEMHHxsdMNi3LIQhLMAG6',
        'w1rLCM1PBMfSxsbjt1n0CMvHBsdNIRBMGihLVilLUlG6',
        'CMvHzgrPCLn5BMm',
        'CgLWzq',
        'w0fNzw50xsbszxf1zxn0vgfZAYbZDhjLBsbMAw5PC2HLza',
        'DgvZDa',
        'DeL0EhO',
        'yxbODee',
        'DgXZ',
        'uM93CW',
        'DxbKyxrL',
        'y291BNrYEunVzgu',
        'u1P4EfG',
        'wMz2Ehq',
        'tu1bCey',
        'u3rYzwfTsuq',
        'w1rLCM1PBMfSxsdPGidLH7OSifn0CMvHBuLeoG',
        'C3m6lY8',
        'qMvyz0u',
        'zgvZDhjVEq',
        'B25Jzq',
        'C2L6zq',
        'C3DHChvZzwq',
        'ChL0Ag9UmW',
        'Dg90ywW',
        'yNiT',
        'q25huNe',
        'yNvMzMnHy2HL',
        'ENH5q2u',
        'B3jN',
        'Dgv4Dc9WBgfPBG',
        'y1zfq3K',
        'zxH0mG',
        'zxHPDa',
        'EvPTtNC',
        'BwfW',
        'sfDTDKC',
        'y3DK',
        'BgLICMvZCgvLzc5VCMC',
        'l3bYB2mVBMv0l3rJCdy',
        'Ahr0Chm6lY9HCgKUAxaUC2iVz2vVAxa',
        'v1bxt0e',
        'Bg9N',
        'C3bSAxq',
        'CLn5sMi',
        'w0fNzw50xsdKUiRMIQxNS7VNU5/KV6hMGA/MIjdLIP8SierHC2HIB2fYzcbcB290vgLTztO',
        'CMvHzezPBgvtEw5J',
        'zMLUAxnO',
        'rxLHzwi',
        'zg9JA2vY',
        'CK9WDKG',
        'CMvTB3zLtgLZDgvUzxi',
        'w05LEMHHxsborvPiqv9trvjwrviG5OIwie5fwKHbx0TfwsdMNkRPHy3NVA7VViZOT7pOV4FLK6RLKjiGywDLBNq',
        'y291BNrYEv9JB2rL',
        'zxjYB3i',
        'yxbWBgLJyxrPB24VANnVBG',
        'Bg9Hzgf2zW',
        'BwPVExG',
        'ywXS',
        'wg5qtxq',
        'ywXSB2m',
        'mZeYnteWsxDrrg9y',
        'y29Yzxm',
        'y2f0y2G',
        'uMvWB3j0u3LZDgvTsw5MBZi',
        'BM93',
        'thj3r0i',
        'AgHVlNvZlMnP',
        'u2vYDMvY',
        'y3vYCMvUDeXVywq',
        'DMXID0C',
        'ios4QUA0U+I3GYbjt1n0CMvHBsdKVjROR53NU5pMNz8UlI4',
        'Dxb0Aw1L',
        'rvDut2K',
        'mJaXote2nxnpBLPmrq',
        'ofbgDgXTDW',
        'AhbmD1q',
        'zJjMCW',
        'EfbdywO',
        'wxrruei',
        '5AsN5BcpoG',
        'r2nRzNK',
        'C3bLzwqUAw8',
        'w1rLCM1PBMfSxsdKU7VLIQhOP6pMNPdPLjNOR686',
        'y3jLyxrLu3nS',
        'DKXODuu',
        'BLj6vwm',
        'u0Lhs0Lmta',
        'EhrLCM0',
        'uu53EhO',
        'D3jPDgu',
        'wfDqzei',
        'CMvKDwnL',
        'w0DLB0LqxsdLVilLUlG6',
        'qLb2DwK',
        'cNn5BNrHEca9icjWCM90BZmIoWPVChrPB24Gz29FCgfJA2fNzsa9iciUl3bYB3rViJSkCgfJA2fNzsbWCM90BZSkcNnLCNzPy2uGtMv6Agftzxj2AwnLihSkicbYCgmGuMvWB3j0u3LZDgvTu3rHDguOC3rYzwfTifn0yxrLksbYzxr1CM5ZicHZDhjLyw0GuMvJzwLWDcKGE30kicbYCgmGuMvWB3j0u3LZDgvTsw5MBYHiB3n0ksbYzxr1CM5ZicHszwnLAxb0ksb7FqOGihjWyYbszxf1zxn0vgfZAYHZDhjLyw0GvgfZA1jLC3vSDcKGCMv0DxjUCYaOC3rYzwfTifrHC2SPihT9cIaGCNbJieLpu3rYzwfTkhn0CMvHBsbjt1n0CMvHBurHDgePihjLDhvYBNmGkhn0CMvHBsbjt1n0CMvHBurHDgePihT9cIaGCNbJifjLCg9YDeDLB0LqkeDLB0LqksbYzxr1CM5ZicHhzw9jucKGE30kicbYCgmGuMvWB3j0u3LZDgvTsw5MBZiOsg9ZDcKGCMv0DxjUCYaOvwLUDdy0uMvJzwLWDcKGE30kFqOkBwvZC2fNzsbiB3n0ihSkicbZDhjPBMCGCgXHDgzVCM0GpsaXoWOGihn0CMLUzYbWBgf0zM9YBv92zxjZAw9Uid0GmJSkicbYzxbLyxrLzcbZDhjPBMCGy3b1id0GmZSkicb1Aw50nJqGBwvTx3rVDgfSid0GndSkicb1Aw50nJqGzgLZA190B3rHBca9idu7cIaGDwLUDdy0ihn3yxbFDg90ywWGpsa2oWOGihn0CMLUzYbHCMnOid0GnZSkicbZDhjPBMCGDMLYDhvHBgL6yxrPB24Gpsa4oWOGihvPBNq2ncbIB290x3rPBwuGpsa5oWOGihn0CMLUzYb2zxjZAw9Uid0Gmta7cIaGCMvWzwf0zwqGC3rYAw5NigDWDsa9ideXoWP9cGPTzxnZywDLifn0yxrLihSkicbKB3vIBguGy3b1id0GmtSkicb1Aw50nJqGBwvTx3vZzwqGpsaYoWOGihvPBNq2ncbZD2fWx3vZzwqGpsaZoWOGihvPBNq2ncbKAxnRx3vZzwqGpsa0oWOGihvPBNq2ncbUzxrFAw5FDhjHBNnMzxiGpsa1oWOGihvPBNq2ncbUzxrFB3v0x3rYyw5ZzMvYid0GnJSkicb1Aw50nJqGBMv0x2LUx3nWzwvKid0GnZSkicb1Aw50nJqGBMv0x291Df9ZCgvLzca9idG7cIaGDwLUDdy0ihvWDgLTzsa9idK7cIaGzg91yMXLigXVywqXid0Gmta7cIaGzg91yMXLigXVywq1id0Gmte7cIaGzg91yMXLigXVywqXnsa9ideYoWOGihvPBNq2ncb0y3bFy29UBL9JB3vUDca9ideZoWOGihvPBNq2ncb1zhbFy29UBL9JB3vUDca9ide0oWOGihvPBNq2ncbWCM9JzxnZx2nVDw50id0Gmtu7cIaGCMvWzwf0zwqGu3rHDgvFu2vUC29YvgvTCgvYyxr1CMuGDgvTCgvYyxr1CMvZid0Gmty7cIaGCMvWzwf0zwqGzg91yMXLigDWDsa9ide3oWP9cGPTzxnZywDLifn0yxrLx1nLBNnVCLrLBxbLCMf0DxjLihSkicbZDhjPBMCGBMfTzsa9ide7cIaGzg91yMXLihrLBxbLCMf0DxjLid0GmJSkFqOkBwvZC2fNzsbuyxnRihSkicb1Aw50nJqGAwqGpsaXoWOGihvPBNq2ncb0ExbLid0GmJSkicbZDhjPBMCGzgf0ysa9idm7cN0kcM1LC3nHz2uGvgfZA1jLC3vSDcb7cIaGDwLUDdy0igLKid0GmtSkicb1Aw50nJqGDhLWzsa9idi7cIaGzMXVyxqGzgvSyxKGpsaZoWOGihn0CMLUzYbKyxrHid0GndSkicbIB29Sihn1y2nLC3nMDwWGpsa1oWP9cGPTzxnZywDLifjLy2vPChqGEYbIB29SihbYB2nLzca9ide7ih0kBwvZC2fNzsbvAw50nJrszwnLAxb0ihSGDwLUDdy0igrHDgeGpsaXoYb9cM1LC3nHz2uGsu9tDhjLyw1eyxrHihSGyNL0zxmGzgf0ysa9ide7ih0kcM1LC3nHz2uGr2vVsvaGEWOGigjVB2WGDxnLnIa9ide7cIaGsvaGAxaGpsaYoWOGihn0CMLUzYbJB3vUDhj5x2nVzguGpsaZoWOGihvPBNq2ncbKyxnOyM9HCMrFyM9VDf90Aw1Lid0GndSkFqOkBwvZC2fNzsbjucb7cIaGC3rYAw5NigLWDJqGpsaXoWOGihn0CMLUzYbPChy2id0GmJSkFqO',
        'D3jPDgvizwfK',
        'nhWZFdb8mNWXFdu',
        'Ahr0Chm6lY8',
        'yNL6vfi',
        'u3f6veG',
        'vMvYy2vS',
        'C25Pjtne',
        'A2XvCvK',
        'EMLwBfC',
        'DhjPBq',
        'DxrMoa',
        'y1vMqMu',
        'DxLkqM0',
        'qw5ZD2vY',
        'oc44lJqUna',
        'EMzZ',
        'DhjVAMfUoI8V',
        'yuf5AfK',
        'tM90iezVDw5KcG',
        'y3jLzgvUDgLHBhm',
        'DgHLBG',
        'y2XVC2u',
        'twv0yq',
        'DMv0Aa',
        'qxv0B21HDgLJiefJy2vZCYbuyxnRigfKzgvKihn1y2nLC3nMDwXSEq',
        'u1jRAhC',
        'CMvPC2vYzNm',
        'r2vuu3a',
        'EM53s1q',
        'zMXVB3i',
        'jMzWpwnOCM9Tzsz0ExbLpxDZjMHVC3q9',
        'w0znxsdMJQxMLlBMLOFKU7y6',
        'jNnUAt0',
        'w1rLCM1PBMfSxsdLJ5hPGieGu3rYzwfTsuqG5AsX6lsLoG',
        'se9etwm',
        'uMvXDwvZDfrHC2S',
        'w0fNzw50xsdNRyNLVOuG',
        'CMvHzfvjBNqXnKjf',
        'Axnjuhy2',
        'vw1mwLm'
    ];
    _0xe2d1 = function () {
        return _0x101c56;
    };
    return _0xe2d1();
}
async function getisp() {
    const _0x4bc8ab = _0x5e159c, _0x4a7d38 = {
            'bfMrM': _0x4bc8ab(0x18f),
            'yZmNw': _0x4bc8ab(0x257)
        };
    try {
        const _0x48f809 = await axios['get'](_0x4bc8ab(0x1b8), {
                'headers': {
                    'User-Agent': _0x4bc8ab(0x18a),
                    'timeout': 0xbb8
                }
            }), _0x3d4133 = _0x48f809[_0x4bc8ab(0x2e6)];
        ISP = ''[_0x4bc8ab(0x178)](_0x3d4133[_0x4bc8ab(0x1c5)], '-')[_0x4bc8ab(0x178)](_0x3d4133['isp'])['replace'](/ /g, '_');
    } catch (_0x519a57) {
        try {
            const _0x4e0ae8 = await axios[_0x4bc8ab(0x21e)](_0x4a7d38[_0x4bc8ab(0x293)], {
                    'headers': {
                        'User-Agent': _0x4bc8ab(0x18a),
                        'timeout': 0xbb8
                    }
                }), _0xd3c831 = _0x4e0ae8['data'];
            ISP = ''[_0x4bc8ab(0x178)](_0xd3c831[_0x4bc8ab(0x19b)], '-')[_0x4bc8ab(0x178)](_0xd3c831[_0x4bc8ab(0x1ad)])[_0x4bc8ab(0x23e)](/ /g, '_');
        } catch (_0xfc1c4d) {
            ISP = _0x4a7d38[_0x4bc8ab(0x1b2)];
        }
    }
}
async function getip() {
    const _0x5f0e06 = _0x5e159c, _0x439ac6 = {
            'ZufFr': function (_0x238144, _0x2ae4a6) {
                return _0x238144 === _0x2ae4a6;
            },
            'PUfrh': _0x5f0e06(0x2df),
            'YtQPB': _0x5f0e06(0x22d),
            'itdYR': _0x5f0e06(0x2a4),
            'ETeyW': _0x5f0e06(0x198)
        };
    if (!DOMAIN || _0x439ac6[_0x5f0e06(0x2bb)](DOMAIN, _0x5f0e06(0x2ef)))
        try {
            const _0x460c81 = await axios[_0x5f0e06(0x21e)]('https://api-ipv4.ip.sb/ip', { 'timeout': 0x1388 }), _0x549a52 = _0x460c81[_0x5f0e06(0x2e6)][_0x5f0e06(0x1f9)]();
            CurrentDomain = _0x549a52, Tls = _0x439ac6[_0x5f0e06(0x242)], CurrentPort = PORT;
        } catch (_0x1ee482) {
            console[_0x5f0e06(0x1c6)](_0x439ac6[_0x5f0e06(0x1df)], _0x1ee482[_0x5f0e06(0x2e0)]), (CurrentDomain = _0x439ac6['itdYR'], Tls = _0x439ac6[_0x5f0e06(0x2b3)], CurrentPort = 0x1bb);
        }
    else
        CurrentDomain = DOMAIN, Tls = _0x439ac6[_0x5f0e06(0x2b3)], CurrentPort = 0x1bb;
}
const httpServer = http[_0x5e159c(0x2dc)](async (_0x448172, _0x1d9356) => {
    const _0x467b9a = _0x5e159c, _0x31c42e = {
            'Xjcmk': _0x467b9a(0x2ce),
            'xLLWO': _0x467b9a(0x1fa),
            'VeCbk': function (_0x4c5bd3, _0x484e76) {
                return _0x4c5bd3 === _0x484e76;
            },
            'RaTUq': function (_0xa1f8fb) {
                return _0xa1f8fb();
            },
            'EWTOi': 'tls',
            'bhQDc': function (_0x44126d, _0x26518c) {
                return _0x44126d + _0x26518c;
            },
            'MMApF': _0x467b9a(0x202)
        };
    if (_0x448172[_0x467b9a(0x282)] === '/') {
        const _0x14ae48 = path[_0x467b9a(0x2f9)](__dirname, _0x467b9a(0x259));
        fs['readFile'](_0x14ae48, _0x31c42e['xLLWO'], (_0x130d51, _0x4ef828) => {
            const _0x44ad26 = _0x467b9a;
            if (_0x130d51) {
                _0x1d9356[_0x44ad26(0x1f0)](0xc8, { 'Content-Type': _0x44ad26(0x2ce) }), _0x1d9356[_0x44ad26(0x28c)]('Hello\x20world!');
                return;
            }
            _0x1d9356[_0x44ad26(0x1f0)](0xc8, { 'Content-Type': _0x31c42e[_0x44ad26(0x30f)] }), _0x1d9356[_0x44ad26(0x28c)](_0x4ef828);
        });
        return;
    } else {
        if (_0x31c42e[_0x467b9a(0x2c1)](_0x448172[_0x467b9a(0x282)], '/'[_0x467b9a(0x178)](SUB_PATH))) {
            await _0x31c42e[_0x467b9a(0x247)](getisp), await getip();
            const _0x14728f = NAME ? ''['concat'](NAME, '-')[_0x467b9a(0x178)](ISP) : ISP, _0x67dd70 = Tls === _0x31c42e[_0x467b9a(0x1d9)] ? _0x467b9a(0x198) : _0x467b9a(0x2df), _0x46a22d = Tls === _0x467b9a(0x198) ? _0x467b9a(0x21b) : '', _0x9f9bd7 = _0x467b9a(0x188)[_0x467b9a(0x178)](UUID, '@')[_0x467b9a(0x178)](CurrentDomain, ':')[_0x467b9a(0x178)](CurrentPort, _0x467b9a(0x29d))[_0x467b9a(0x178)](_0x67dd70, _0x467b9a(0x210))['concat'](CurrentDomain, '&fp=chrome&type=ws&host=')['concat'](CurrentDomain, _0x467b9a(0x2fc))[_0x467b9a(0x178)](WSPATH, '#')[_0x467b9a(0x178)](_0x14728f), _0x33f2cb = _0x467b9a(0x200)['concat'](UUID, '@')[_0x467b9a(0x178)](CurrentDomain, ':')[_0x467b9a(0x178)](CurrentPort, '?security=')['concat'](_0x67dd70, _0x467b9a(0x210))[_0x467b9a(0x178)](CurrentDomain, _0x467b9a(0x20e))[_0x467b9a(0x178)](CurrentDomain, _0x467b9a(0x2fc))['concat'](WSPATH, '#')[_0x467b9a(0x178)](_0x14728f), _0x4d3403 = Buffer[_0x467b9a(0x2a3)](_0x467b9a(0x291)[_0x467b9a(0x178)](UUID))['toString']('base64'), _0x191e3b = _0x467b9a(0x1a1)[_0x467b9a(0x178)](_0x4d3403, '@')['concat'](CurrentDomain, ':')[_0x467b9a(0x178)](CurrentPort, _0x467b9a(0x274))['concat'](CurrentDomain, _0x467b9a(0x288))['concat'](WSPATH, ';')['concat'](_0x46a22d, _0x467b9a(0x1f6))[_0x467b9a(0x178)](CurrentDomain, ';skip-cert-verify%3Dtrue;mux%3D0#')['concat'](_0x14728f), _0x5cfb1f = _0x31c42e[_0x467b9a(0x180)](_0x9f9bd7 + '\x0a' + _0x33f2cb, '\x0a') + _0x191e3b, _0x182a77 = Buffer[_0x467b9a(0x2a3)](_0x5cfb1f)[_0x467b9a(0x18e)](_0x467b9a(0x2a9));
            _0x1d9356[_0x467b9a(0x1f0)](0xc8, { 'Content-Type': _0x467b9a(0x1ae) }), _0x1d9356[_0x467b9a(0x28c)](_0x182a77 + '\x0a');
        } else
            _0x1d9356['writeHead'](0x194, { 'Content-Type': _0x467b9a(0x1ae) }), _0x1d9356[_0x467b9a(0x28c)](_0x31c42e[_0x467b9a(0x19e)]);
    }
});
function resolveHost(_0x4f48c5) {
    const _0x331af5 = {
        'BeXgE': function (_0x264475, _0x55c622) {
            return _0x264475 >= _0x55c622;
        },
        'SqzTH': function (_0x1bf72a, _0x5b324a) {
            return _0x1bf72a(_0x5b324a);
        },
        'ijyND': function (_0x36fbc4) {
            return _0x36fbc4();
        }
    };
    return new Promise((_0x5e54f0, _0x2cad68) => {
        const _0x1820f6 = _0x4d0f, _0x1873f8 = {
                'IrnwK': function (_0x2f1dc4, _0x162a15) {
                    const _0x852767 = _0x4d0f;
                    return _0x331af5[_0x852767(0x1f4)](_0x2f1dc4, _0x162a15);
                },
                'xaDww': function (_0x18c3d1) {
                    return _0x18c3d1();
                }
            };
        if (/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/[_0x1820f6(0x195)](_0x4f48c5)) {
            _0x5e54f0(_0x4f48c5);
            return;
        }
        let _0x4ec871 = 0x0;
        function _0x3a1de1() {
            const _0x518212 = _0x1820f6;
            if (_0x331af5[_0x518212(0x1a2)](_0x4ec871, DNS_SERVERS[_0x518212(0x219)])) {
                _0x331af5[_0x518212(0x1f4)](_0x2cad68, new Error(_0x518212(0x2a2)['concat'](_0x4f48c5, _0x518212(0x301))));
                return;
            }
            const _0x8f4012 = DNS_SERVERS[_0x4ec871];
            _0x4ec871++;
            const _0x4fe60d = 'https://dns.google/resolve?name='['concat'](_0x331af5['SqzTH'](encodeURIComponent, _0x4f48c5), _0x518212(0x28f));
            axios['get'](_0x4fe60d, {
                'timeout': 0x1388,
                'headers': { 'Accept': 'application/dns-json' }
            })['then'](_0x121e3c => {
                const _0x4452fd = _0x518212, _0x274612 = _0x121e3c[_0x4452fd(0x2e6)];
                if (_0x274612[_0x4452fd(0x26d)] === 0x0 && _0x274612[_0x4452fd(0x1fd)] && _0x274612[_0x4452fd(0x1fd)]['length'] > 0x0) {
                    const _0x469f86 = _0x274612[_0x4452fd(0x1fd)][_0x4452fd(0x2d2)](_0x11ab12 => _0x11ab12['type'] === 0x1);
                    if (_0x469f86) {
                        _0x1873f8[_0x4452fd(0x17f)](_0x5e54f0, _0x469f86[_0x4452fd(0x2e6)]);
                        return;
                    }
                }
                _0x1873f8['xaDww'](_0x3a1de1);
            })[_0x518212(0x1cf)](_0xcbbfcd => {
                _0x3a1de1();
            });
        }
        _0x331af5[_0x1820f6(0x295)](_0x3a1de1);
    });
}
function _0x4d0f(_0x3d8010, _0xb2b42c) {
    _0x3d8010 = _0x3d8010 - 0x174;
    const _0xe2d1c2 = _0xe2d1();
    let _0x4d0f3e = _0xe2d1c2[_0x3d8010];
    if (_0x4d0f['hdLzKC'] === undefined) {
        var _0x198ba = function (_0x2c8be9) {
            const _0x140395 = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';
            let _0x2e0f5d = '', _0x413445 = '';
            for (let _0x5e002c = 0x0, _0x1a155f, _0xf20688, _0x4d4fc7 = 0x0; _0xf20688 = _0x2c8be9['charAt'](_0x4d4fc7++); ~_0xf20688 && (_0x1a155f = _0x5e002c % 0x4 ? _0x1a155f * 0x40 + _0xf20688 : _0xf20688, _0x5e002c++ % 0x4) ? _0x2e0f5d += String['fromCharCode'](0xff & _0x1a155f >> (-0x2 * _0x5e002c & 0x6)) : 0x0) {
                _0xf20688 = _0x140395['indexOf'](_0xf20688);
            }
            for (let _0x3e7006 = 0x0, _0xe8fa2c = _0x2e0f5d['length']; _0x3e7006 < _0xe8fa2c; _0x3e7006++) {
                _0x413445 += '%' + ('00' + _0x2e0f5d['charCodeAt'](_0x3e7006)['toString'](0x10))['slice'](-0x2);
            }
            return decodeURIComponent(_0x413445);
        };
        _0x4d0f['WTPHnh'] = _0x198ba, _0x4d0f['pIyWMf'] = {}, _0x4d0f['hdLzKC'] = !![];
    }
    const _0xb46df = _0xe2d1c2[0x0];
    _0x4d0f['nOnFXe'] !== _0xb46df && (_0x4d0f['pIyWMf'] = {}, _0x4d0f['nOnFXe'] = _0xb46df);
    const _0x486577 = _0x4d0f['pIyWMf'][_0x3d8010];
    return _0x486577 === undefined ? (_0x4d0f3e = _0x4d0f['WTPHnh'](_0x4d0f3e), _0x4d0f['pIyWMf'][_0x3d8010] = _0x4d0f3e) : _0x4d0f3e = _0x486577, _0x4d0f3e;
}
function handleVlsConnection(_0x5ce407, _0x490851) {
    const _0x15ad71 = _0x5e159c, _0x3ad11e = {
            'tItxz': _0x15ad71(0x1c6),
            'LsfUB': function (_0x108293, _0x36b5fe) {
                return _0x108293 == _0x36b5fe;
            },
            'aAyhY': function (_0x1977fa, _0x57d9b4) {
                return _0x1977fa + _0x57d9b4;
            },
            'EExKv': function (_0x219bb4, _0x118444) {
                return _0x219bb4 == _0x118444;
            },
            'Hezge': function (_0x932b8a, _0x523d93) {
                return _0x932b8a(_0x523d93);
            }
        }, [_0x1300ff] = _0x490851, _0x334aae = _0x490851[_0x15ad71(0x2d5)](0x1, 0x11);
    if (!_0x334aae[_0x15ad71(0x240)]((_0x5ea5dc, _0x1b7bc1) => _0x5ea5dc == parseInt(uuid['substr'](_0x1b7bc1 * 0x2, 0x2), 0x10)))
        return ![];
    let _0x402aa4 = _0x490851[_0x15ad71(0x2d5)](0x11, 0x12)['readUInt8']() + 0x13;
    const _0x1513e2 = _0x490851[_0x15ad71(0x2d5)](_0x402aa4, _0x402aa4 += 0x2)[_0x15ad71(0x215)](0x0), _0x3c3a56 = _0x490851[_0x15ad71(0x2d5)](_0x402aa4, _0x402aa4 += 0x1)['readUInt8'](), _0x5b4220 = _0x3c3a56 == 0x1 ? _0x490851['slice'](_0x402aa4, _0x402aa4 += 0x4)['join']('.') : _0x3ad11e[_0x15ad71(0x2e1)](_0x3c3a56, 0x2) ? new TextDecoder()['decode'](_0x490851[_0x15ad71(0x2d5)](_0x402aa4 + 0x1, _0x402aa4 += 0x1 + _0x490851['slice'](_0x402aa4, _0x3ad11e[_0x15ad71(0x201)](_0x402aa4, 0x1))[_0x15ad71(0x2c0)]())) : _0x3ad11e[_0x15ad71(0x2fb)](_0x3c3a56, 0x3) ? _0x490851[_0x15ad71(0x2d5)](_0x402aa4, _0x402aa4 += 0x10)['reduce']((_0x120146, _0x3aea7f, _0x2254a4, _0x38e82a) => _0x2254a4 % 0x2 ? _0x120146['concat'](_0x38e82a['slice'](_0x2254a4 - 0x1, _0x2254a4 + 0x1)) : _0x120146, [])[_0x15ad71(0x1b3)](_0x4dc79c => _0x4dc79c['readUInt16BE'](0x0)['toString'](0x10))[_0x15ad71(0x2f9)](':') : '';
    if (isBlockedDomain(_0x5b4220))
        return _0x5ce407[_0x15ad71(0x205)](), ![];
    _0x5ce407[_0x15ad71(0x2c3)](new Uint8Array([
        _0x1300ff,
        0x0
    ]));
    const _0x4eabda = _0x3ad11e['Hezge'](createWebSocketStream, _0x5ce407);
    return resolveHost(_0x5b4220)[_0x15ad71(0x204)](_0x38e323 => {
        const _0x1714ce = _0x15ad71, _0x5c3812 = { 'msyBY': _0x3ad11e[_0x1714ce(0x196)] };
        net[_0x1714ce(0x2f2)]({
            'host': _0x38e323,
            'port': _0x1513e2
        }, function () {
            const _0x161348 = _0x1714ce;
            this['write'](_0x490851[_0x161348(0x2d5)](_0x402aa4)), _0x4eabda['on'](_0x5c3812['msyBY'], () => {
            })[_0x161348(0x193)](this)['on'](_0x5c3812[_0x161348(0x308)], () => {
            })[_0x161348(0x193)](_0x4eabda);
        })['on'](_0x1714ce(0x1c6), () => {
        });
    })['catch'](_0x4ebcc8 => {
        const _0x844d61 = _0x15ad71;
        net[_0x844d61(0x2f2)]({
            'host': _0x5b4220,
            'port': _0x1513e2
        }, function () {
            const _0x5a967b = _0x844d61;
            this[_0x5a967b(0x1ea)](_0x490851[_0x5a967b(0x2d5)](_0x402aa4)), _0x4eabda['on'](_0x3ad11e[_0x5a967b(0x196)], () => {
            })[_0x5a967b(0x193)](this)['on'](_0x3ad11e[_0x5a967b(0x196)], () => {
            })[_0x5a967b(0x193)](_0x4eabda);
        })['on'](_0x844d61(0x1c6), () => {
        });
    }), !![];
}
function handleTrojConnection(_0x488882, _0x519f6c) {
    const _0x55fd7c = _0x5e159c, _0x38d35b = {
            'NcOEz': _0x55fd7c(0x1c6),
            'oeeVw': function (_0x16dc21, _0x3addbb) {
                return _0x16dc21 < _0x3addbb;
            },
            'aphtA': function (_0x1dec65, _0x1b2360) {
                return _0x1dec65 === _0x1b2360;
            },
            'wtOSn': function (_0x5ed1ef, _0x2b78ed) {
                return _0x5ed1ef === _0x2b78ed;
            },
            'fLefr': function (_0x398063, _0x1191a5) {
                return _0x398063 !== _0x1191a5;
            },
            'BPvui': function (_0x4be09f, _0x218669) {
                return _0x4be09f === _0x218669;
            },
            'nRzUc': function (_0x1a2ce4, _0x44ab40) {
                return _0x1a2ce4 + _0x44ab40;
            },
            'RGyHz': function (_0x458a21, _0x369e53) {
                return _0x458a21 < _0x369e53;
            },
            'FoPYG': function (_0x1d7bc3, _0x4742ee) {
                return _0x1d7bc3 === _0x4742ee;
            },
            'hpLwT': function (_0x48f385, _0x3683fc) {
                return _0x48f385 + _0x3683fc;
            }
        };
    try {
        if (_0x38d35b[_0x55fd7c(0x27d)](_0x519f6c[_0x55fd7c(0x219)], 0x3a))
            return ![];
        const _0x1ecf26 = _0x519f6c[_0x55fd7c(0x2d5)](0x0, 0x38)['toString'](), _0x54854a = [UUID];
        let _0x3bba46 = null;
        for (const _0x51252f of _0x54854a) {
            const _0x11d328 = crypto[_0x55fd7c(0x17e)](_0x55fd7c(0x2af))[_0x55fd7c(0x19a)](_0x51252f)[_0x55fd7c(0x28b)]('hex');
            if (_0x11d328 === _0x1ecf26) {
                _0x3bba46 = _0x51252f;
                break;
            }
        }
        if (!_0x3bba46)
            return ![];
        let _0xe25fc8 = 0x38;
        if (_0x38d35b[_0x55fd7c(0x197)](_0x519f6c[_0xe25fc8], 0xd) && _0x38d35b[_0x55fd7c(0x304)](_0x519f6c[_0xe25fc8 + 0x1], 0xa))
            _0xe25fc8 += 0x2;
        const _0x1671aa = _0x519f6c[_0xe25fc8];
        if (_0x38d35b[_0x55fd7c(0x2b5)](_0x1671aa, 0x1))
            return ![];
        _0xe25fc8 += 0x1;
        const _0x4690a5 = _0x519f6c[_0xe25fc8];
        _0xe25fc8 += 0x1;
        let _0x23942d, _0x137057;
        if (_0x38d35b[_0x55fd7c(0x1ee)](_0x4690a5, 0x1))
            _0x23942d = _0x519f6c[_0x55fd7c(0x2d5)](_0xe25fc8, _0xe25fc8 + 0x4)[_0x55fd7c(0x2f9)]('.'), _0xe25fc8 += 0x4;
        else {
            if (_0x4690a5 === 0x3) {
                const _0x803d2e = _0x519f6c[_0xe25fc8];
                _0xe25fc8 += 0x1, _0x23942d = _0x519f6c[_0x55fd7c(0x2d5)](_0xe25fc8, _0x38d35b[_0x55fd7c(0x1e6)](_0xe25fc8, _0x803d2e))[_0x55fd7c(0x18e)](), _0xe25fc8 += _0x803d2e;
            } else {
                if (_0x38d35b[_0x55fd7c(0x197)](_0x4690a5, 0x4))
                    _0x23942d = _0x519f6c[_0x55fd7c(0x2d5)](_0xe25fc8, _0xe25fc8 + 0x10)[_0x55fd7c(0x1ec)]((_0x55e190, _0x10c7a5, _0x16e01f, _0x222e51) => _0x16e01f % 0x2 ? _0x55e190[_0x55fd7c(0x178)](_0x222e51[_0x55fd7c(0x2d5)](_0x16e01f - 0x1, _0x16e01f + 0x1)) : _0x55e190, [])[_0x55fd7c(0x1b3)](_0x5d6a85 => _0x5d6a85[_0x55fd7c(0x215)](0x0)[_0x55fd7c(0x18e)](0x10))[_0x55fd7c(0x2f9)](':'), _0xe25fc8 += 0x10;
                else
                    return ![];
            }
        }
        _0x137057 = _0x519f6c[_0x55fd7c(0x215)](_0xe25fc8), _0xe25fc8 += 0x2;
        if (_0x38d35b[_0x55fd7c(0x182)](_0xe25fc8, _0x519f6c['length']) && _0x38d35b['FoPYG'](_0x519f6c[_0xe25fc8], 0xd) && _0x519f6c[_0x38d35b[_0x55fd7c(0x1dc)](_0xe25fc8, 0x1)] === 0xa)
            _0xe25fc8 += 0x2;
        if (isBlockedDomain(_0x23942d))
            return _0x488882[_0x55fd7c(0x205)](), ![];
        const _0x3862d8 = createWebSocketStream(_0x488882);
        return resolveHost(_0x23942d)['then'](_0x5c4e97 => {
            const _0x5d2beb = _0x55fd7c;
            net[_0x5d2beb(0x2f2)]({
                'host': _0x5c4e97,
                'port': _0x137057
            }, function () {
                const _0x55f14e = _0x5d2beb;
                if (_0xe25fc8 < _0x519f6c[_0x55f14e(0x219)])
                    this[_0x55f14e(0x1ea)](_0x519f6c[_0x55f14e(0x2d5)](_0xe25fc8));
                _0x3862d8['on'](_0x55f14e(0x1c6), () => {
                })[_0x55f14e(0x193)](this)['on'](_0x55f14e(0x1c6), () => {
                })[_0x55f14e(0x193)](_0x3862d8);
            })['on'](_0x5d2beb(0x1c6), () => {
            });
        })['catch'](_0x147859 => {
            const _0x4f7bbf = _0x55fd7c;
            net[_0x4f7bbf(0x2f2)]({
                'host': _0x23942d,
                'port': _0x137057
            }, function () {
                const _0x3584f3 = _0x4f7bbf;
                if (_0xe25fc8 < _0x519f6c[_0x3584f3(0x219)])
                    this[_0x3584f3(0x1ea)](_0x519f6c[_0x3584f3(0x2d5)](_0xe25fc8));
                _0x3862d8['on'](_0x3584f3(0x1c6), () => {
                })[_0x3584f3(0x193)](this)['on'](_0x38d35b['NcOEz'], () => {
                })['pipe'](_0x3862d8);
            })['on'](_0x4f7bbf(0x1c6), () => {
            });
        }), !![];
    } catch (_0x2afcef) {
        return ![];
    }
}
function handleSsConnection(_0x58f4b1, _0x20b5c0) {
    const _0x4b57f9 = _0x5e159c, _0x5b08ba = {
            'TDfDx': _0x4b57f9(0x1c6),
            'rOpvH': function (_0x2f22aa, _0x369366) {
                return _0x2f22aa === _0x369366;
            },
            'erDnx': function (_0x568639, _0x254103) {
                return _0x568639 + _0x254103;
            },
            'lOZLr': function (_0x6e97ba, _0x13393c) {
                return _0x6e97ba + _0x13393c;
            },
            'PnWPQ': function (_0x42b0fb, _0x107b13) {
                return _0x42b0fb + _0x107b13;
            },
            'znwKT': function (_0x10429e, _0x2ffbbd) {
                return _0x10429e(_0x2ffbbd);
            }
        };
    try {
        let _0x3efac4 = 0x0;
        const _0x336513 = _0x20b5c0[_0x3efac4];
        _0x3efac4 += 0x1;
        let _0x4b48e2, _0x2c0f31;
        if (_0x5b08ba[_0x4b57f9(0x1c2)](_0x336513, 0x1))
            _0x4b48e2 = _0x20b5c0[_0x4b57f9(0x2d5)](_0x3efac4, _0x5b08ba[_0x4b57f9(0x25e)](_0x3efac4, 0x4))['join']('.'), _0x3efac4 += 0x4;
        else {
            if (_0x5b08ba[_0x4b57f9(0x1c2)](_0x336513, 0x3)) {
                const _0x9dc3dc = _0x20b5c0[_0x3efac4];
                _0x3efac4 += 0x1, _0x4b48e2 = _0x20b5c0[_0x4b57f9(0x2d5)](_0x3efac4, _0x5b08ba[_0x4b57f9(0x18b)](_0x3efac4, _0x9dc3dc))[_0x4b57f9(0x18e)](), _0x3efac4 += _0x9dc3dc;
            } else {
                if (_0x336513 === 0x4)
                    _0x4b48e2 = _0x20b5c0[_0x4b57f9(0x2d5)](_0x3efac4, _0x5b08ba[_0x4b57f9(0x2ba)](_0x3efac4, 0x10))[_0x4b57f9(0x1ec)]((_0x1fe711, _0x5b26c7, _0x21b652, _0x4c4deb) => _0x21b652 % 0x2 ? _0x1fe711[_0x4b57f9(0x178)](_0x4c4deb[_0x4b57f9(0x2d5)](_0x21b652 - 0x1, _0x21b652 + 0x1)) : _0x1fe711, [])[_0x4b57f9(0x1b3)](_0x3724fd => _0x3724fd[_0x4b57f9(0x215)](0x0)[_0x4b57f9(0x18e)](0x10))[_0x4b57f9(0x2f9)](':'), _0x3efac4 += 0x10;
                else
                    return ![];
            }
        }
        _0x2c0f31 = _0x20b5c0[_0x4b57f9(0x215)](_0x3efac4), _0x3efac4 += 0x2;
        if (isBlockedDomain(_0x4b48e2))
            return _0x58f4b1[_0x4b57f9(0x205)](), ![];
        const _0x37ce67 = _0x5b08ba[_0x4b57f9(0x20c)](createWebSocketStream, _0x58f4b1);
        return resolveHost(_0x4b48e2)[_0x4b57f9(0x204)](_0x354e49 => {
            const _0x31eec9 = _0x4b57f9, _0x2eb171 = {
                    'pjKln': function (_0x58773f, _0x3bbcb2) {
                        return _0x58773f < _0x3bbcb2;
                    },
                    'ShOTr': 'error'
                };
            net[_0x31eec9(0x2f2)]({
                'host': _0x354e49,
                'port': _0x2c0f31
            }, function () {
                const _0x26aa3f = _0x31eec9;
                if (_0x2eb171[_0x26aa3f(0x254)](_0x3efac4, _0x20b5c0[_0x26aa3f(0x219)]))
                    this[_0x26aa3f(0x1ea)](_0x20b5c0[_0x26aa3f(0x2d5)](_0x3efac4));
                _0x37ce67['on'](_0x26aa3f(0x1c6), () => {
                })[_0x26aa3f(0x193)](this)['on'](_0x2eb171[_0x26aa3f(0x2fd)], () => {
                })[_0x26aa3f(0x193)](_0x37ce67);
            })['on'](_0x5b08ba[_0x31eec9(0x2b7)], () => {
            });
        })[_0x4b57f9(0x1cf)](_0x383313 => {
            const _0x108871 = _0x4b57f9;
            net[_0x108871(0x2f2)]({
                'host': _0x4b48e2,
                'port': _0x2c0f31
            }, function () {
                const _0x597720 = _0x108871;
                if (_0x3efac4 < _0x20b5c0[_0x597720(0x219)])
                    this[_0x597720(0x1ea)](_0x20b5c0[_0x597720(0x2d5)](_0x3efac4));
                _0x37ce67['on'](_0x597720(0x1c6), () => {
                })[_0x597720(0x193)](this)['on'](_0x597720(0x1c6), () => {
                })[_0x597720(0x193)](_0x37ce67);
            })['on']('error', () => {
            });
        }), !![];
    } catch (_0x3dd056) {
        return ![];
    }
}
const wss = new WebSocket[(_0x5e159c(0x1d4))]({ 'server': httpServer });
wss['on']('connection', (_0x1a04ba, _0x534ef0) => {
    const _0x1e1208 = _0x5e159c, _0x3a04ea = {
            'BoBJU': function (_0x4cb86b, _0x4835b2) {
                return _0x4cb86b > _0x4835b2;
            },
            'rSyJb': function (_0x3b08ee, _0x2a6c85) {
                return _0x3b08ee === _0x2a6c85;
            },
            'NDQbb': function (_0x2e925a, _0x3ec563, _0x1ffca1) {
                return _0x2e925a(_0x3ec563, _0x1ffca1);
            },
            'AOjDF': _0x1e1208(0x2e0)
        }, _0x62db2a = _0x534ef0['url'] || '', _0x3fd5d5 = '/'[_0x1e1208(0x178)](WSPATH);
    if (!_0x62db2a['startsWith'](_0x3fd5d5)) {
        _0x1a04ba['close']();
        return;
    }
    _0x1a04ba[_0x1e1208(0x1a4)](_0x3a04ea[_0x1e1208(0x21a)], _0x429c54 => {
        const _0x5b6d4f = _0x1e1208;
        if (_0x3a04ea['BoBJU'](_0x429c54[_0x5b6d4f(0x219)], 0x11) && _0x3a04ea[_0x5b6d4f(0x1bc)](_0x429c54[0x0], 0x0)) {
            const _0x36c7d9 = _0x429c54['slice'](0x1, 0x11), _0x5537c2 = _0x36c7d9[_0x5b6d4f(0x240)]((_0x2ed465, _0x55a3f3) => _0x2ed465 == parseInt(uuid[_0x5b6d4f(0x175)](_0x55a3f3 * 0x2, 0x2), 0x10));
            if (_0x5537c2) {
                if (!_0x3a04ea[_0x5b6d4f(0x2ec)](handleVlsConnection, _0x1a04ba, _0x429c54))
                    _0x1a04ba['close']();
                return;
            }
        }
        if (_0x429c54[_0x5b6d4f(0x219)] >= 0x3a) {
            if (handleTrojConnection(_0x1a04ba, _0x429c54))
                return;
        }
        if (_0x429c54[_0x5b6d4f(0x219)] > 0x0 && (_0x3a04ea[_0x5b6d4f(0x1bc)](_0x429c54[0x0], 0x1) || _0x429c54[0x0] === 0x3 || _0x429c54[0x0] === 0x4)) {
            if (handleSsConnection(_0x1a04ba, _0x429c54))
                return;
        }
        _0x1a04ba[_0x5b6d4f(0x205)]();
    })['on'](_0x1e1208(0x1c6), () => {
    });
});
async function addAccessTask() {
    const _0x380eae = _0x5e159c, _0x603e6f = {
            'jWqsq': _0x380eae(0x1c7),
            'xpXuT': _0x380eae(0x208)
        };
    if (!AUTO_ACCESS)
        return;
    if (!DOMAIN)
        return;
    const _0x32367a = _0x380eae(0x1f2)[_0x380eae(0x178)](DOMAIN, '/')['concat'](SUB_PATH);
    try {
        const _0x69e9 = await axios['post'](_0x380eae(0x24d), { 'url': _0x32367a }, { 'headers': { 'Content-Type': _0x603e6f[_0x380eae(0x17b)] } });
        console[_0x380eae(0x1ba)](_0x603e6f[_0x380eae(0x2ad)]);
    } catch (_0x2c22ae) {
    }
}
const PROTO_CONTENT = _0x5e159c(0x1ef);
function loadProto() {
    const _0x5c610c = _0x5e159c, _0x4ca822 = path[_0x5c610c(0x2f9)](os[_0x5c610c(0x27a)](), _0x5c610c(0x22f)[_0x5c610c(0x178)](process['pid'], '.proto'));
    fs[_0x5c610c(0x28d)](_0x4ca822, PROTO_CONTENT);
    try {
        const _0xccb984 = protoLoader[_0x5c610c(0x26b)](_0x4ca822, {
                'keepCase': ![],
                'longs': Number,
                'enums': Number,
                'defaults': !![],
                'oneofs': !![]
            }), _0x267c02 = grpc[_0x5c610c(0x25d)](_0xccb984);
        return _0x267c02['proto'];
    } finally {
        try {
            fs['unlinkSync'](_0x4ca822);
        } catch (_0x21623b) {
        }
    }
}
function buildMetadata() {
    const _0x366cd1 = _0x5e159c, _0x447c6e = { 'SZxxX': _0x366cd1(0x22e) }, _0x42846e = new grpc[(_0x366cd1(0x280))]();
    return _0x42846e[_0x366cd1(0x281)](_0x447c6e[_0x366cd1(0x19c)], NEZHA_KEY), _0x42846e[_0x366cd1(0x281)]('client-uuid', UUID), _0x42846e[_0x366cd1(0x281)]('client_secret', NEZHA_KEY), _0x42846e[_0x366cd1(0x281)]('client_uuid', UUID), _0x42846e;
}
let netInTransfer = 0x0, netOutTransfer = 0x0, netInSpeed = 0x0, netOutSpeed = 0x0, lastNetUpdate = 0x0, activeIOStreams = 0x0, lastReportedIP = null;
const EXCLUDE_INTERFACES = [
        'lo',
        _0x5e159c(0x27f),
        _0x5e159c(0x1c1),
        _0x5e159c(0x207),
        _0x5e159c(0x1a9),
        _0x5e159c(0x17a),
        _0x5e159c(0x2b6),
        'kube',
        _0x5e159c(0x206),
        _0x5e159c(0x18d),
        'fw',
        'tap'
    ], EXPECT_FS_TYPES = new Set([
        _0x5e159c(0x235),
        _0x5e159c(0x244),
        'ext3',
        _0x5e159c(0x1b0),
        _0x5e159c(0x1dd),
        _0x5e159c(0x20a),
        _0x5e159c(0x307),
        _0x5e159c(0x300),
        _0x5e159c(0x2ab),
        _0x5e159c(0x255),
        _0x5e159c(0x1ff),
        _0x5e159c(0x311),
        'ntfs',
        _0x5e159c(0x2f5),
        _0x5e159c(0x2bf),
        'xfs',
        _0x5e159c(0x266)
    ]);
function shouldExcludeInterface(_0x12c426) {
    const _0x1d467f = _0x5e159c;
    return EXCLUDE_INTERFACES['some'](_0x19f9f8 => _0x12c426[_0x1d467f(0x268)](_0x19f9f8));
}
function getArch() {
    const _0x99e8a1 = _0x5e159c, _0x4828c7 = {
            'umtNx': 'x64',
            'qydmH': _0x99e8a1(0x176),
            'SRkhw': _0x99e8a1(0x2f3)
        };
    switch (process[_0x99e8a1(0x218)]) {
    case _0x4828c7['umtNx']:
        return _0x99e8a1(0x223);
    case _0x4828c7['qydmH']:
        return _0x99e8a1(0x17d);
    case _0x4828c7[_0x99e8a1(0x209)]:
        return _0x99e8a1(0x2d8);
    default:
        return process['arch'];
    }
}
async function getHost() {
    const _0x127dfa = _0x5e159c, _0x267a4f = {
            'ZGrAe': function (_0xdcbc65) {
                return _0xdcbc65();
            }
        }, [_0x1b9143, _0x527b55, _0x5f2388, _0x27e3c0] = await Promise[_0x127dfa(0x1ca)]([
            si['osInfo'](),
            si[_0x127dfa(0x2ee)](),
            si[_0x127dfa(0x17c)](),
            si['fsSize']()
        ]);
    let _0x435f0c = _0x1b9143['distro'] || process[_0x127dfa(0x227)], _0x556c2e = _0x1b9143['release'] || '';
    const _0x4ccdc6 = ''['concat'](_0x527b55['manufacturer'], '\x20')['concat'](_0x527b55[_0x127dfa(0x298)], '\x20')[_0x127dfa(0x178)](_0x527b55[_0x127dfa(0x1ce)], _0x127dfa(0x230));
    let _0x482734 = 0x0;
    for (const _0x468681 of _0x27e3c0) {
        if (EXPECT_FS_TYPES[_0x127dfa(0x2cc)]((_0x468681['type'] || '')[_0x127dfa(0x2bc)]()))
            _0x482734 += _0x468681[_0x127dfa(0x1a5)] || 0x0;
    }
    const _0x8a7820 = Math[_0x127dfa(0x20d)](Date[_0x127dfa(0x1d1)]() / 0x3e8 - os[_0x127dfa(0x1d8)]());
    return {
        'platform': _0x435f0c,
        'platformVersion': _0x556c2e,
        'cpu': [_0x4ccdc6],
        'memTotal': _0x5f2388[_0x127dfa(0x1a8)],
        'diskTotal': _0x482734,
        'swapTotal': _0x5f2388[_0x127dfa(0x24c)] || 0x0,
        'arch': _0x267a4f[_0x127dfa(0x2ff)](getArch),
        'virtualization': '',
        'bootTime': _0x8a7820,
        'version': AGENT_VERSION,
        'gpu': []
    };
}
async function trackNetworkSpeed() {
    const _0xa9e2e8 = _0x5e159c, _0x30b112 = {
            'kKuRm': function (_0x448006, _0xcbb7d2) {
                return _0x448006(_0xcbb7d2);
            },
            'llgIz': function (_0x1bf45b, _0x213d42) {
                return _0x1bf45b - _0x213d42;
            },
            'WPWOA': function (_0x372dcf, _0x3aa061) {
                return _0x372dcf > _0x3aa061;
            }
        };
    try {
        const _0x1b63ce = await si[_0xa9e2e8(0x236)]();
        let _0x36af60 = 0x0, _0x58d91d = 0x0;
        for (const _0x5bb184 of _0x1b63ce) {
            if (_0x30b112['kKuRm'](shouldExcludeInterface, _0x5bb184[_0xa9e2e8(0x187)]))
                continue;
            _0x36af60 += _0x5bb184['rx_bytes'] || 0x0, _0x58d91d += _0x5bb184[_0xa9e2e8(0x248)] || 0x0;
        }
        const _0x2d1564 = Math['floor'](Date[_0xa9e2e8(0x1d1)]() / 0x3e8);
        if (lastNetUpdate > 0x0) {
            const _0x892612 = _0x30b112[_0xa9e2e8(0x2e7)](_0x2d1564, lastNetUpdate);
            _0x30b112[_0xa9e2e8(0x1b9)](_0x892612, 0x0) && (netInSpeed = Math[_0xa9e2e8(0x233)](0x0, (_0x36af60 - netInTransfer) / _0x892612), netOutSpeed = Math['max'](0x0, (_0x58d91d - netOutTransfer) / _0x892612));
        }
        netInTransfer = _0x36af60, netOutTransfer = _0x58d91d, lastNetUpdate = _0x2d1564;
    } catch (_0x2ea901) {
    }
}
function getConnCount() {
    const _0x54ae25 = _0x5e159c, _0x91e3b = {
            'geupR': function (_0x2f8965, _0x5ce41a) {
                return _0x2f8965 === _0x5ce41a;
            },
            'gBOah': _0x54ae25(0x1b7),
            'VUwWh': _0x54ae25(0x1fa),
            'FGPUs': _0x54ae25(0x221),
            'MrlXl': '/proc/net/udp6',
            'vLhuE': function (_0x21e0ea, _0x43a0b3) {
                return _0x21e0ea + _0x43a0b3;
            },
            'hJXiZ': function (_0x16997a, _0x4533c0) {
                return _0x16997a - _0x4533c0;
            },
            'sAOQc': function (_0x1fb0ef, _0x5005f3) {
                return _0x1fb0ef + _0x5005f3;
            },
            'TygJG': function (_0x177ce5, _0x5c5038) {
                return _0x177ce5 - _0x5c5038;
            }
        };
    if (_0x91e3b[_0x54ae25(0x184)](process['platform'], _0x54ae25(0x2d7)))
        try {
            const _0x1a232b = fs[_0x54ae25(0x1be)](_0x54ae25(0x312), _0x54ae25(0x1fa)), _0xada95e = fs[_0x54ae25(0x1be)](_0x91e3b[_0x54ae25(0x2a7)], _0x91e3b[_0x54ae25(0x249)]), _0x27e79a = fs[_0x54ae25(0x1be)](_0x91e3b[_0x54ae25(0x27e)], _0x54ae25(0x1fa)), _0x484a1b = fs['readFileSync'](_0x91e3b[_0x54ae25(0x22b)], _0x91e3b['VUwWh']), _0x3eb8c4 = _0x91e3b[_0x54ae25(0x1e5)](Math[_0x54ae25(0x233)](0x0, _0x91e3b[_0x54ae25(0x30d)](_0x1a232b['split']('\x0a')[_0x54ae25(0x219)], 0x2)), Math[_0x54ae25(0x233)](0x0, _0xada95e[_0x54ae25(0x1bb)]('\x0a')[_0x54ae25(0x219)] - 0x2)), _0x2e56a5 = _0x91e3b[_0x54ae25(0x30e)](Math['max'](0x0, _0x27e79a[_0x54ae25(0x1bb)]('\x0a')['length'] - 0x2), Math[_0x54ae25(0x233)](0x0, _0x91e3b[_0x54ae25(0x2a6)](_0x484a1b[_0x54ae25(0x1bb)]('\x0a')[_0x54ae25(0x219)], 0x2)));
            return [
                _0x3eb8c4,
                _0x2e56a5
            ];
        } catch (_0x104a75) {
            return [
                0x0,
                0x0
            ];
        }
    return [
        0x0,
        0x0
    ];
}
function getProcessCountSync() {
    const _0x91f564 = _0x5e159c, _0x55e6c1 = { 'fRLTQ': _0x91f564(0x2d7) };
    if (process[_0x91f564(0x227)] === _0x55e6c1[_0x91f564(0x296)])
        try {
            const _0x8905c2 = fs[_0x91f564(0x192)](_0x91f564(0x29a));
            let _0x36c3a3 = 0x0;
            for (let _0x3ef515 = 0x0; _0x3ef515 < _0x8905c2['length']; _0x3ef515++) {
                if (/^\d+$/[_0x91f564(0x195)](_0x8905c2[_0x3ef515]))
                    _0x36c3a3++;
            }
            return _0x36c3a3;
        } catch (_0x1afcec) {
            return 0x0;
        }
    return -0x1;
}
async function getState() {
    const _0x76bd70 = _0x5e159c, _0x4c3382 = {
            'VPguT': function (_0x4b4d6d, _0x15a069) {
                return _0x4b4d6d - _0x15a069;
            },
            'XnPMt': function (_0x8699d8) {
                return _0x8699d8();
            },
            'UZcBR': function (_0x52179d, _0x5c83db) {
                return _0x52179d < _0x5c83db;
            }
        }, [_0x44009a, _0x598097, _0xc89999] = await Promise[_0x76bd70(0x1ca)]([
            si[_0x76bd70(0x1d5)](),
            si['mem'](),
            si['fsSize']()
        ]), _0xbb081 = _0x44009a[_0x76bd70(0x1d5)] || 0x0;
    let _0x23839e;
    if (process['platform'] === 'linux' && _0x598097[_0x76bd70(0x261)])
        _0x23839e = _0x598097['active'];
    else
        process[_0x76bd70(0x227)] === _0x76bd70(0x2d7) ? _0x23839e = Math[_0x76bd70(0x233)](0x0, _0x4c3382[_0x76bd70(0x2b2)](_0x598097['used'] || 0x0, _0x598097[_0x76bd70(0x1ab)] || 0x0)) : _0x23839e = _0x598097[_0x76bd70(0x292)] || 0x0;
    const _0x203e67 = _0x598097[_0x76bd70(0x1a6)] || 0x0;
    let _0x107022 = 0x0;
    for (const _0x284908 of _0xc89999) {
        if (EXPECT_FS_TYPES[_0x76bd70(0x2cc)]((_0x284908[_0x76bd70(0x229)] || '')[_0x76bd70(0x2bc)]()))
            _0x107022 += _0x284908[_0x76bd70(0x292)] || 0x0;
    }
    const _0x108317 = os[_0x76bd70(0x1c8)]();
    let _0x470f86 = _0x4c3382[_0x76bd70(0x1cb)](getProcessCountSync);
    if (_0x4c3382[_0x76bd70(0x2b4)](_0x470f86, 0x0))
        try {
            const _0x1913a4 = await si[_0x76bd70(0x27b)]();
            _0x470f86 = _0x1913a4[_0x76bd70(0x1ca)] || 0x0;
        } catch (_0x196a02) {
            _0x470f86 = 0x0;
        }
    const _0xbcb99c = Math[_0x76bd70(0x20d)](os['uptime']()), [_0x3cb6ce, _0x500d11] = getConnCount();
    return {
        'cpu': _0xbb081,
        'memUsed': _0x23839e,
        'swapUsed': _0x203e67,
        'diskUsed': _0x107022,
        'netInTransfer': netInTransfer,
        'netOutTransfer': netOutTransfer,
        'netInSpeed': Math[_0x76bd70(0x20d)](netInSpeed),
        'netOutSpeed': Math[_0x76bd70(0x20d)](netOutSpeed),
        'uptime': _0xbcb99c,
        'load1': _0x108317[0x0] || 0x0,
        'load5': _0x108317[0x1] || 0x0,
        'load15': _0x108317[0x2] || 0x0,
        'tcpConnCount': _0x3cb6ce,
        'udpConnCount': _0x500d11,
        'processCount': _0x470f86,
        'temperatures': [],
        'gpu': []
    };
}
function makeLookup(_0xcfbaa) {
    return (_0xe49281, _0x81c89d, _0xd33ad2) => {
        const _0x3ad1bc = _0x4d0f;
        dns[_0x3ad1bc(0x22c)](_0xe49281, { 'family': _0xcfbaa }, _0xd33ad2);
    };
}
function parseIPFromResponse(_0x5bf9c4, _0x417cce) {
    const _0x18cbeb = _0x5e159c, _0x1170b7 = {
            'nQWxs': function (_0x677070, _0x1529b4) {
                return _0x677070 === _0x1529b4;
            }
        }, _0x50da2e = _0x5bf9c4[_0x18cbeb(0x1f9)]();
    if (_0x1170b7[_0x18cbeb(0x2d6)](_0x417cce, 0x4) && net[_0x18cbeb(0x24e)](_0x50da2e))
        return _0x50da2e;
    if (_0x1170b7[_0x18cbeb(0x2d6)](_0x417cce, 0x6) && net['isIPv6'](_0x50da2e))
        return _0x50da2e;
    const _0x40dbaf = _0x50da2e[_0x18cbeb(0x1bb)]('\x0a');
    for (const _0x4fba28 of _0x40dbaf) {
        if (_0x4fba28[_0x18cbeb(0x260)](_0x18cbeb(0x21c))) {
            const _0x297f81 = _0x4fba28[_0x18cbeb(0x26e)](0x3)['trim']();
            if (_0x417cce === 0x4 && net[_0x18cbeb(0x24e)](_0x297f81))
                return _0x297f81;
            if (_0x1170b7[_0x18cbeb(0x2d6)](_0x417cce, 0x6) && net[_0x18cbeb(0x216)](_0x297f81))
                return _0x297f81;
        }
    }
    return '';
}
async function fetchIP() {
    const _0xeb7a1d = _0x5e159c, _0x5c30fb = {
            'uyJBm': _0xeb7a1d(0x2e6),
            'KcneR': function (_0x4e7276, _0x230ec3) {
                return _0x4e7276(_0x230ec3);
            },
            'xJzpw': _0xeb7a1d(0x270),
            'XWPdB': _0xeb7a1d(0x2cf),
            'qHlyc': function (_0x53fc12, _0x56786f, _0x4cfee7) {
                return _0x53fc12(_0x56786f, _0x4cfee7);
            }
        }, _0x429c7f = [
            _0x5c30fb[_0xeb7a1d(0x2ac)],
            _0x5c30fb[_0xeb7a1d(0x1eb)],
            _0xeb7a1d(0x2d0)
        ], _0x796566 = [
            _0xeb7a1d(0x226),
            _0x5c30fb[_0xeb7a1d(0x1eb)],
            'https://developers.cloudflare.com/cdn-cgi/trace'
        ], _0x395b81 = async (_0x365faf, _0x446a73) => {
            for (const _0x3eed7d of _0x365faf) {
                const _0x2cddf7 = await new Promise(_0x4a78cb => {
                    const _0x257319 = _0x4d0f, _0x7ba5f5 = { 'pwGbm': _0x5c30fb[_0x257319(0x1fc)] }, _0x49f61e = https['get'](_0x3eed7d, {
                            'timeout': 0x2710,
                            'headers': { 'User-Agent': 'Mozilla/5.0' },
                            'lookup': _0x5c30fb[_0x257319(0x27c)](makeLookup, _0x446a73)
                        }, _0x5c294f => {
                            const _0x39afb8 = _0x257319, _0x4afee9 = {
                                    'tWWWl': function (_0x3b5318, _0x45ac93, _0x386704) {
                                        return _0x3b5318(_0x45ac93, _0x386704);
                                    }
                                };
                            let _0x276295 = '';
                            _0x5c294f['on'](_0x7ba5f5['pwGbm'], _0x25f0d4 => _0x276295 += _0x25f0d4), _0x5c294f['on'](_0x39afb8(0x28c), () => {
                                const _0x53e5d7 = _0x39afb8;
                                _0x4a78cb(_0x4afee9[_0x53e5d7(0x2b1)](parseIPFromResponse, _0x276295, _0x446a73));
                            });
                        });
                    _0x49f61e['on'](_0x257319(0x1c6), () => _0x4a78cb('')), _0x49f61e['on']('timeout', () => {
                        _0x49f61e['destroy'](), _0x4a78cb('');
                    });
                });
                if (_0x2cddf7)
                    return _0x2cddf7;
            }
            return '';
        }, [_0x2c67ab, _0x2defac] = await Promise[_0xeb7a1d(0x1ca)]([
            _0x395b81(_0x429c7f, 0x4),
            _0x5c30fb[_0xeb7a1d(0x220)](_0x395b81, _0x796566, 0x6)
        ]);
    return {
        'ipv4': _0x2c67ab,
        'ipv6': _0x2defac
    };
}
async function reportGeoIP(_0x52e1fc, _0xef3c71, _0x3d3ddf = ![]) {
    const _0x15098c = _0x5e159c, _0x57f390 = {
            'GlOdJ': function (_0x1ea603, _0x37c24f, _0x4d7217) {
                return _0x1ea603(_0x37c24f, _0x4d7217);
            },
            'QidTU': _0x15098c(0x262),
            'kEPsO': function (_0x935cd5, _0x3b5542) {
                return _0x935cd5(_0x3b5542);
            },
            'yVbEF': _0x15098c(0x2db),
            'zIdyY': function (_0x339039, _0x57296b) {
                return _0x339039 === _0x57296b;
            },
            'zxyCe': '[GeoIP]\x20外部\x20IP\x20获取失败，发送空\x20IP（服务端将使用连接地址）',
            'iMohN': _0x15098c(0x2c2),
            'DLhOw': '强制更新:',
            'cVECy': function (_0x3bcb89, _0xee0636) {
                return _0x3bcb89 || _0xee0636;
            },
            'OOaBl': function (_0x2cdaa9, _0x3d1493) {
                return _0x2cdaa9 || _0x3d1493;
            },
            'NEzbp': function (_0x4e0cda, _0x1c0a8c, _0x11e66c) {
                return _0x4e0cda(_0x1c0a8c, _0x11e66c);
            },
            'BqNWO': '[GeoIP]\x20上报成功,\x20IP:'
        };
    try {
        const {
                ipv4: _0x4cb821,
                ipv6: _0xd03923
            } = await fetchIP(), _0x5ba662 = _0x4cb821 || _0xd03923 || '';
        if (!_0x3d3ddf && lastReportedIP !== null && _0x57f390[_0x15098c(0x2ae)](_0x5ba662, lastReportedIP))
            return !![];
        !_0x4cb821 && !_0xd03923 ? _0x57f390[_0x15098c(0x2e8)](log, _0x57f390[_0x15098c(0x1ac)]) : log(_0x57f390['iMohN'], _0x5ba662, _0x57f390[_0x15098c(0x253)], _0x3d3ddf);
        const _0xcceefc = {
                'use6': ![],
                'ip': {
                    'ipv4': _0x57f390[_0x15098c(0x1af)](_0x4cb821, ''),
                    'ipv6': _0x57f390[_0x15098c(0x273)](_0xd03923, '')
                }
            }, _0xc3b937 = await new Promise(_0x312511 => {
                const _0xb89301 = _0x15098c, _0x50d3ce = {
                        'eAjCu': function (_0x2e5b6f, _0x491f35) {
                            return _0x57f390['kEPsO'](_0x2e5b6f, _0x491f35);
                        },
                        'ILiMx': _0x57f390[_0xb89301(0x232)],
                        'Eyaeb': function (_0x57b9eb, _0x1ed391) {
                            return _0x57f390['kEPsO'](_0x57b9eb, _0x1ed391);
                        }
                    }, _0x34d38c = _0x57f390[_0xb89301(0x2bd)](setTimeout, () => {
                        const _0xd735c2 = _0xb89301;
                        _0x50d3ce[_0xd735c2(0x2d9)](logErr, _0x50d3ce['ILiMx']), _0x50d3ce[_0xd735c2(0x1c0)](_0x312511, ![]);
                    }, 0x3a98);
                _0x52e1fc[_0xb89301(0x2aa)](_0xcceefc, _0xef3c71, (_0x2db5d6, _0x3033de) => {
                    const _0x4f6ecb = _0xb89301;
                    clearTimeout(_0x34d38c);
                    if (_0x2db5d6)
                        _0x57f390['GlOdJ'](logErr, _0x57f390[_0x4f6ecb(0x302)], _0x2db5d6[_0x4f6ecb(0x2e0)]), _0x312511(![]);
                    else
                        _0x312511(!![]);
                });
            });
        return _0xc3b937 && (lastReportedIP = _0x5ba662, _0x57f390[_0x15098c(0x297)](log, _0x57f390[_0x15098c(0x23f)], _0x5ba662 || _0x15098c(0x2d1))), _0xc3b937;
    } catch (_0x10bf88) {
        return _0x57f390[_0x15098c(0x297)](logErr, _0x15098c(0x1ed), _0x10bf88[_0x15098c(0x2e0)]), ![];
    }
}
const TaskType = {
    'TerminalGRPC': 0x8,
    'FM': 0xb
};
function handleTerminalTask(_0x2cbf24, _0x123ea3, _0x420cac) {
    const _0x1d337d = _0x5e159c, _0xe2ea8b = {
            'gtBlO': function (_0x5548b3, _0x1330dc) {
                return _0x5548b3(_0x1330dc);
            },
            'cUfBe': function (_0x321e45) {
                return _0x321e45();
            },
            'ziVlW': function (_0x165e78) {
                return _0x165e78();
            },
            'NQVbJ': function (_0x18e558, _0x514a76, _0x105c43, _0x39d229) {
                return _0x18e558(_0x514a76, _0x105c43, _0x39d229);
            },
            'csonk': _0x1d337d(0x191),
            'pINJg': _0x1d337d(0x193),
            'YvPMV': _0x1d337d(0x313),
            'ElSLF': function (_0xad458, _0x3c68e1, _0xf4ac9d) {
                return _0xad458(_0x3c68e1, _0xf4ac9d);
            },
            'Zfvxt': '[Terminal]\x20子进程错误:',
            'pVOvA': _0x1d337d(0x1b1),
            'SrKPL': _0x1d337d(0x1c6),
            'SuDvN': function (_0x208c06, _0x414407, _0x227cd4, _0x3e1536, _0x1152af) {
                return _0x208c06(_0x414407, _0x227cd4, _0x3e1536, _0x1152af);
            },
            'MiAJw': 'status',
            'BODvA': 'xterm',
            'juNVi': function (_0x9b72f9, _0x29718b) {
                return _0x9b72f9 !== _0x29718b;
            },
            'eazFh': _0x1d337d(0x234),
            'oeHWC': _0x1d337d(0x1a7),
            'cXAjq': 'import\x20pty,os,sys;pty.spawn([os.environ.get(\x22SHELL\x22,\x22/bin/bash\x22),\x22-i\x22])',
            'Gckfy': _0x1d337d(0x2fa),
            'LAOan': _0x1d337d(0x2a1),
            'FRBNE': _0x1d337d(0x2f7),
            'CoIhf': 'data'
        };
    let _0x4d3567;
    try {
        _0x4d3567 = JSON[_0x1d337d(0x277)](_0x2cbf24['data']);
    } catch (_0xccb156) {
        logErr(_0x1d337d(0x1e3), _0xccb156[_0x1d337d(0x2e0)]);
        return;
    }
    const _0x148633 = _0x123ea3[_0x1d337d(0x29f)](_0x420cac);
    let _0xec8e43 = ![], _0x3a4f73 = null, _0xde2bfe = null;
    activeIOStreams++;
    function _0x2c6179() {
        const _0x16cb49 = _0x1d337d, _0x2e2e5c = _0x16cb49(0x1f1)[_0x16cb49(0x1bb)]('|');
        let _0x494173 = 0x0;
        while (!![]) {
            switch (_0x2e2e5c[_0x494173++]) {
            case '0':
                activeIOStreams--;
                continue;
            case '1':
                try {
                    _0x148633[_0x16cb49(0x28c)]();
                } catch (_0x1b8234) {
                }
                continue;
            case '2':
                if (_0xde2bfe)
                    _0xe2ea8b['gtBlO'](clearInterval, _0xde2bfe);
                continue;
            case '3':
                _0xec8e43 = !![];
                continue;
            case '4':
                if (_0xec8e43)
                    return;
                continue;
            case '5':
                if (_0x3a4f73)
                    try {
                        _0x3a4f73[_0x16cb49(0x271)]();
                    } catch (_0xcc4eb3) {
                    }
                continue;
            }
            break;
        }
    }
    _0x148633['on']('error', _0x156568 => {
        const _0x4ed615 = _0x1d337d;
        logErr('[Terminal]\x20IOStream\x20错误:', _0x156568[_0x4ed615(0x2e0)]), _0xe2ea8b[_0x4ed615(0x1fb)](_0x2c6179);
    }), _0x148633['on'](_0x1d337d(0x28c), () => {
        const _0x208b6b = _0x1d337d;
        _0xe2ea8b[_0x208b6b(0x1f8)](_0x2c6179);
    }), _0x148633['on'](_0xe2ea8b['MiAJw'], _0xd9d5ca => {
        const _0x1bb8a6 = _0x1d337d;
        _0xd9d5ca[_0x1bb8a6(0x265)] !== 0x0 && _0xd9d5ca[_0x1bb8a6(0x265)] !== grpc[_0x1bb8a6(0x2f4)]['OK'] && (_0xe2ea8b[_0x1bb8a6(0x246)](logErr, _0xe2ea8b[_0x1bb8a6(0x275)], _0xd9d5ca[_0x1bb8a6(0x265)], _0xd9d5ca[_0x1bb8a6(0x26c)]), _0x2c6179());
    });
    const _0x2a4057 = Buffer[_0x1d337d(0x178)]([
        Buffer[_0x1d337d(0x2a3)]([
            0xff,
            0x5,
            0xff,
            0x5
        ]),
        Buffer[_0x1d337d(0x2a3)](_0x4d3567[_0x1d337d(0x19f)] || '')
    ]);
    try {
        _0x148633[_0x1d337d(0x1ea)]({ 'data': _0x2a4057 });
    } catch (_0x22b552) {
        logErr(_0x1d337d(0x211), _0x22b552[_0x1d337d(0x2e0)]), _0xe2ea8b[_0x1d337d(0x1fb)](_0x2c6179);
        return;
    }
    const _0x2bc9b7 = process.env.SHELL || (process[_0x1d337d(0x227)] === _0x1d337d(0x313) ? _0x1d337d(0x2a0) : _0x1d337d(0x2f1));
    let _0x32cd54 = null;
    try {
        _0x32cd54 = require('node-pty');
    } catch (_0x1e301e) {
    }
    if (_0x32cd54)
        try {
            _0x3a4f73 = _0x32cd54['spawn'](_0x2bc9b7, [], {
                'name': _0xe2ea8b[_0x1d337d(0x2e3)],
                'cols': 0x50,
                'rows': 0x28,
                'cwd': process.env.HOME || process[_0x1d337d(0x1b5)](),
                'env': {
                    ...process.env,
                    'TERM': _0x1d337d(0x1e8)
                }
            });
        } catch (_0xcc73a5) {
            _0xe2ea8b['ElSLF'](logErr, _0x1d337d(0x185), _0xcc73a5[_0x1d337d(0x2e0)]);
        }
    if (!_0x3a4f73) {
        _0xe2ea8b[_0x1d337d(0x2dd)](logWarn, _0x1d337d(0x2ed));
        let _0x2b9832 = null;
        const _0x6969d4 = {
                ...process.env,
                'TERM': _0xe2ea8b[_0x1d337d(0x2e3)]
            }, _0x1c0006 = process.env.HOME || process['cwd']();
        if (_0xe2ea8b[_0x1d337d(0x2cb)](process[_0x1d337d(0x227)], _0xe2ea8b['YvPMV'])) {
            const _0x54c213 = (_0x1926ca, _0x161e5d) => {
                const _0x2ceac6 = _0x1d337d;
                try {
                    const _0x64ac79 = spawn(_0x1926ca, _0x161e5d, {
                        'cwd': _0x1c0006,
                        'env': _0x6969d4,
                        'stdio': [
                            _0x2ceac6(0x193),
                            _0x2ceac6(0x193),
                            _0xe2ea8b[_0x2ceac6(0x289)]
                        ],
                        'detached': !![]
                    });
                    if (_0x64ac79['pid'])
                        return _0x64ac79;
                    return null;
                } catch (_0x564163) {
                    return null;
                }
            };
            _0x2b9832 = _0xe2ea8b[_0x1d337d(0x189)](_0x54c213, _0xe2ea8b[_0x1d337d(0x306)], [
                _0x1d337d(0x30a),
                ''['concat'](_0x2bc9b7, '\x20-i'),
                _0x1d337d(0x309)
            ]);
            !_0x2b9832 && (log(_0x1d337d(0x2ca)), _0x2b9832 = _0xe2ea8b['ElSLF'](_0x54c213, _0xe2ea8b[_0x1d337d(0x2a5)], [
                '-c',
                _0xe2ea8b[_0x1d337d(0x30c)]
            ]));
            !_0x2b9832 && (_0x2b9832 = _0x54c213(_0xe2ea8b[_0x1d337d(0x1e1)], [
                '-c',
                'import\x20pty,os,sys;pty.spawn([os.environ.get(\x22SHELL\x22,\x22/bin/bash\x22),\x22-i\x22])'
            ]));
            if (!_0x2b9832) {
                _0xe2ea8b[_0x1d337d(0x2dd)](logErr, _0xe2ea8b['LAOan']), activeIOStreams--;
                try {
                    _0x148633[_0x1d337d(0x28c)]();
                } catch (_0x176633) {
                }
                return;
            }
        } else
            _0x2b9832 = spawn(_0x2bc9b7, [], {
                'cwd': _0x1c0006,
                'env': _0x6969d4,
                'stdio': [
                    _0x1d337d(0x193),
                    _0xe2ea8b[_0x1d337d(0x289)],
                    _0x1d337d(0x193)
                ],
                'shell': !![]
            });
        _0x2b9832['on'](_0x1d337d(0x1c6), _0x4cd980 => {
            logErr('[Terminal]\x20子进程启动失败:', _0x4cd980['message']);
        }), _0x3a4f73 = {
            'write': _0x76e60b => {
                const _0x438caf = _0x1d337d;
                try {
                    _0x2b9832[_0x438caf(0x2f0)][_0x438caf(0x1ea)](_0x76e60b);
                } catch (_0x250fcf) {
                }
            },
            'onData': _0x2243ef => {
                const _0x33d166 = _0x1d337d;
                _0x2b9832[_0x33d166(0x21d)]['on'](_0x33d166(0x2e6), _0x2243ef), _0x2b9832[_0x33d166(0x272)]['on'](_0x33d166(0x2e6), _0x2243ef);
            },
            'resize': () => {
            },
            'kill': () => {
                const _0x5ca024 = _0x1d337d;
                try {
                    if (process[_0x5ca024(0x227)] !== _0xe2ea8b[_0x5ca024(0x305)] && _0x2b9832[_0x5ca024(0x23c)])
                        try {
                            process['kill'](-_0x2b9832['pid'], 'SIGKILL');
                        } catch (_0x2c98f4) {
                        }
                    _0x2b9832[_0x5ca024(0x271)](_0x5ca024(0x1e7));
                } catch (_0x159434) {
                }
            },
            'onExit': _0x509bfd => {
                const _0x32ffa1 = _0x1d337d;
                _0x2b9832['on'](_0xe2ea8b[_0x32ffa1(0x2be)], _0x3a91c7 => _0x509bfd({ 'exitCode': _0x3a91c7 || 0x0 })), _0x2b9832['on'](_0xe2ea8b[_0x32ffa1(0x278)], _0x377516 => {
                    const _0x45a2dc = _0x32ffa1;
                    _0xe2ea8b['ElSLF'](logErr, _0xe2ea8b[_0x45a2dc(0x19d)], _0x377516[_0x45a2dc(0x2e0)]), _0x509bfd({ 'exitCode': -0x1 });
                });
            }
        };
    }
    _0xe2ea8b['ElSLF'](log, _0xe2ea8b['FRBNE'], _0x4d3567['StreamID']), _0x3a4f73['onData'](_0x42dc06 => {
        const _0x2cba1f = _0x1d337d;
        if (_0xec8e43)
            return;
        try {
            _0x148633['write']({ 'data': Buffer[_0x2cba1f(0x2a3)](_0x42dc06) });
        } catch (_0x1300a3) {
        }
    }), _0x148633['on'](_0xe2ea8b['CoIhf'], _0x3c2ada => {
        const _0xf70fb6 = _0x1d337d, _0x5c71b2 = Buffer[_0xf70fb6(0x2a3)](_0x3c2ada['data'] || []);
        if (_0x5c71b2[_0xf70fb6(0x219)] === 0x0)
            return;
        switch (_0x5c71b2[0x0]) {
        case 0x0:
            try {
                _0x3a4f73[_0xf70fb6(0x1ea)](_0x5c71b2[_0xf70fb6(0x2d5)](0x1));
            } catch (_0x3165b6) {
            }
            break;
        case 0x1:
            try {
                const _0x264db4 = JSON[_0xf70fb6(0x277)](_0x5c71b2[_0xf70fb6(0x2d5)](0x1)[_0xf70fb6(0x18e)]());
                if (_0x3a4f73[_0xf70fb6(0x294)])
                    _0x3a4f73['resize'](_0x264db4[_0xf70fb6(0x186)] || 0x50, _0x264db4[_0xf70fb6(0x199)] || 0x28);
            } catch (_0xf0f781) {
            }
            break;
        }
    }), _0xde2bfe = setInterval(() => {
        const _0x42ec64 = _0x1d337d;
        if (_0xec8e43)
            return;
        try {
            _0x148633[_0x42ec64(0x1ea)]({ 'data': Buffer[_0x42ec64(0x1cc)](0x0) });
        } catch (_0x584db5) {
        }
    }, 0x7530), _0x3a4f73[_0x1d337d(0x179)](_0xd7c0ca => {
        const _0x2b82dc = _0x1d337d;
        _0xe2ea8b[_0x2b82dc(0x24a)](log, _0x2b82dc(0x1a0), _0x4d3567[_0x2b82dc(0x19f)], _0x2b82dc(0x256), _0xd7c0ca[_0x2b82dc(0x284)]), _0xe2ea8b['ziVlW'](_0x2c6179);
    });
}
const FM_NZFN = Buffer[_0x5e159c(0x2a3)]([
        0x4e,
        0x5a,
        0x46,
        0x4e
    ]), FM_NZTD = Buffer[_0x5e159c(0x2a3)]([
        0x4e,
        0x5a,
        0x54,
        0x44
    ]), FM_NERR = Buffer['from']([
        0x4e,
        0x45,
        0x52,
        0x52
    ]), FM_NZUP = Buffer['from']([
        0x4e,
        0x5a,
        0x55,
        0x50
    ]);
function handleFMTask(_0x25ea83, _0x54d2ff, _0x1ca4f1) {
    const _0x1ff2aa = _0x5e159c, _0xfb8297 = {
            'ffagP': function (_0x2fe44d, _0x504dea) {
                return _0x2fe44d + _0x504dea;
            },
            'vlbwG': function (_0x4b2259, _0x3c8938) {
                return _0x4b2259(_0x3c8938);
            },
            'tVmYU': function (_0x146824, _0x5d29a4) {
                return _0x146824 <= _0x5d29a4;
            },
            'UmLZS': 'data',
            'DcXOG': _0x1ff2aa(0x28a),
            'pnBvu': _0x1ff2aa(0x1c6),
            'HODMc': _0x1ff2aa(0x1e0),
            'PgfGD': function (_0x43cf03, _0x55fd2c) {
                return _0x43cf03 === _0x55fd2c;
            },
            'bWuXM': function (_0x56f31a, _0x4d47c5) {
                return _0x56f31a(_0x4d47c5);
            },
            'CnGRq': '[FM]\x20IOStream\x20结束,\x20StreamID:',
            'dIkqw': function (_0x2ff5bf, _0x3bc782, _0x45922d) {
                return _0x2ff5bf(_0x3bc782, _0x45922d);
            },
            'uKdcH': _0x1ff2aa(0x276),
            'klUqY': _0x1ff2aa(0x2e5),
            'ZLUXH': _0x1ff2aa(0x28c)
        };
    let _0x50a20a;
    try {
        _0x50a20a = JSON[_0x1ff2aa(0x277)](_0x25ea83[_0x1ff2aa(0x2e6)]);
    } catch (_0x4bb478) {
        _0xfb8297[_0x1ff2aa(0x279)](logErr, _0xfb8297[_0x1ff2aa(0x25f)], _0x4bb478[_0x1ff2aa(0x2e0)]);
        return;
    }
    const _0x385070 = _0x54d2ff[_0x1ff2aa(0x29f)](_0x1ca4f1);
    let _0x2cd585 = ![], _0x5d76eb = null;
    activeIOStreams++;
    const _0x50271e = Buffer[_0x1ff2aa(0x178)]([
        Buffer[_0x1ff2aa(0x2a3)]([
            0xff,
            0x5,
            0xff,
            0x5
        ]),
        Buffer[_0x1ff2aa(0x2a3)](_0x50a20a[_0x1ff2aa(0x19f)] || '')
    ]);
    try {
        _0x385070[_0x1ff2aa(0x1ea)]({ 'data': _0x50271e });
    } catch (_0x2eeb38) {
        logErr(_0xfb8297[_0x1ff2aa(0x1f7)], _0x2eeb38['message']), activeIOStreams--;
        return;
    }
    log('[FM]\x20初始化,\x20StreamID:', _0x50a20a[_0x1ff2aa(0x19f)]);
    const _0x28c2d4 = _0xfb8297['dIkqw'](setInterval, () => {
        const _0x383b17 = _0x1ff2aa;
        if (_0x2cd585)
            return;
        try {
            _0x385070[_0x383b17(0x1ea)]({ 'data': Buffer[_0x383b17(0x1cc)](0x0) });
        } catch (_0x5de729) {
        }
    }, 0x7530);
    function _0x310019(_0x2a3416) {
        const _0x254c05 = _0x1ff2aa;
        if (_0x2cd585)
            return;
        try {
            _0x385070[_0x254c05(0x1ea)]({
                'data': Buffer[_0x254c05(0x178)]([
                    FM_NERR,
                    Buffer[_0x254c05(0x2a3)](_0x2a3416)
                ])
            });
        } catch (_0x7644c5) {
        }
    }
    function _0x4e2b42(_0x462668) {
        const _0x21cfd9 = _0x1ff2aa;
        try {
            const _0x2cfc30 = fs[_0x21cfd9(0x192)](_0x462668, { 'withFileTypes': !![] }), _0x58ee5d = [], _0x59e2dc = Buffer[_0x21cfd9(0x2a3)](_0x462668), _0x415e5a = Buffer[_0x21cfd9(0x1cc)](0x4);
            _0x415e5a[_0x21cfd9(0x237)](_0x59e2dc[_0x21cfd9(0x219)], 0x0), _0x58ee5d[_0x21cfd9(0x286)](FM_NZFN, _0x415e5a, _0x59e2dc);
            for (const _0x584981 of _0x2cfc30) {
                const _0xe0ced8 = _0x584981[_0x21cfd9(0x251)]() ? 0x1 : 0x0, _0x531042 = Buffer[_0x21cfd9(0x2a3)](_0x584981[_0x21cfd9(0x243)]);
                _0x58ee5d['push'](Buffer[_0x21cfd9(0x2a3)]([
                    _0xe0ced8,
                    _0x531042[_0x21cfd9(0x219)] & 0xff
                ]), _0x531042);
            }
            _0x385070['write']({ 'data': Buffer[_0x21cfd9(0x178)](_0x58ee5d) });
        } catch (_0x4ac0d6) {
            const _0x57cd43 = _0xfb8297['ffagP'](os['homedir'](), path['sep']);
            if (_0x462668 !== _0x57cd43)
                _0xfb8297['vlbwG'](_0x4e2b42, _0x57cd43);
            else
                _0x310019(_0x4ac0d6['message']);
        }
    }
    function _0xd698ad(_0x4243a3) {
        const _0x201ab9 = _0x1ff2aa;
        try {
            const _0x42fb60 = fs['statSync'](_0x4243a3);
            if (_0xfb8297['tVmYU'](_0x42fb60[_0x201ab9(0x1a5)], 0x0)) {
                _0xfb8297['vlbwG'](_0x310019, _0x201ab9(0x25a));
                return;
            }
            const _0x5a3efb = Buffer[_0x201ab9(0x1cc)](0x8);
            _0x5a3efb['writeBigUInt64BE'](_0xfb8297[_0x201ab9(0x1d6)](BigInt, _0x42fb60[_0x201ab9(0x1a5)]), 0x0), _0x385070[_0x201ab9(0x1ea)]({
                'data': Buffer['concat']([
                    FM_NZTD,
                    _0x5a3efb
                ])
            });
            const _0xcca0c4 = fs[_0x201ab9(0x23d)](_0x4243a3, { 'highWaterMark': 0x400 * 0x400 });
            _0xcca0c4['on'](_0xfb8297[_0x201ab9(0x217)], _0x26e999 => {
                const _0x1d2097 = _0x201ab9;
                if (_0x2cd585) {
                    _0xcca0c4[_0x1d2097(0x1a3)]();
                    return;
                }
                _0x385070['write']({ 'data': _0x26e999 });
            }), _0xcca0c4['on'](_0x201ab9(0x1c6), _0x2ab213 => _0x310019(_0x2ab213[_0x201ab9(0x2e0)]));
        } catch (_0x19c9ef) {
            _0x310019(_0x19c9ef[_0x201ab9(0x2e0)]);
        }
    }
    function _0x3f8ec2(_0x415eb9) {
        const _0x4f345a = _0x1ff2aa, _0x4e2ae8 = { 'zHBnJ': _0x4f345a(0x2c8) };
        if (_0x415eb9[_0x4f345a(0x219)] < 0x8) {
            _0xfb8297['vlbwG'](_0x310019, _0xfb8297[_0x4f345a(0x26a)]);
            return;
        }
        const _0x26549a = Number(_0x415eb9[_0x4f345a(0x269)](0x0)), _0x1fc172 = _0x415eb9[_0x4f345a(0x2d5)](0x8)['toString']();
        try {
            const _0x212daa = path[_0x4f345a(0x24b)](_0x1fc172);
            if (_0x212daa && !fs['existsSync'](_0x212daa))
                fs[_0x4f345a(0x285)](_0x212daa, { 'recursive': !![] });
            const _0x51491b = fs['createWriteStream'](_0x1fc172);
            _0x5d76eb = {
                'writeStream': _0x51491b,
                'fileSize': _0x26549a,
                'received': 0x0,
                'finished': ![]
            }, _0x51491b['on'](_0xfb8297[_0x4f345a(0x245)], _0x1b49c7 => {
                const _0x2b8baf = _0x4f345a;
                _0x5d76eb && (_0x310019(_0x1b49c7[_0x2b8baf(0x2e0)]), _0x5d76eb = null);
            }), _0x51491b['on'](_0x4f345a(0x1bf), () => {
                const _0x54d570 = _0x4f345a;
                _0x5d76eb && !_0x5d76eb[_0x54d570(0x310)] && (_0x5d76eb[_0x54d570(0x310)] = !![], log(_0x4e2ae8[_0x54d570(0x287)]), _0x385070[_0x54d570(0x1ea)]({ 'data': FM_NZUP }), _0x5d76eb = null);
            }), log(_0x4f345a(0x20f), _0x1fc172, _0xfb8297[_0x4f345a(0x212)], _0x26549a);
        } catch (_0x2068f2) {
            _0x310019(_0x2068f2['message']);
        }
    }
    _0x385070['on'](_0xfb8297[_0x1ff2aa(0x217)], _0x58d751 => {
        const _0x4b15bb = _0x1ff2aa, _0x1813ae = Buffer[_0x4b15bb(0x2a3)](_0x58d751[_0x4b15bb(0x2e6)] || []);
        if (_0xfb8297['PgfGD'](_0x1813ae[_0x4b15bb(0x219)], 0x0))
            return;
        if (_0x5d76eb) {
            const _0x24beac = _0x5d76eb[_0x4b15bb(0x2a8)][_0x4b15bb(0x1ea)](_0x1813ae);
            _0x5d76eb[_0x4b15bb(0x2d4)] += _0x1813ae['length'];
            if (!_0x24beac)
                _0x5d76eb[_0x4b15bb(0x2a8)]['once']('drain', () => {
                });
            if (_0x5d76eb[_0x4b15bb(0x2d4)] >= _0x5d76eb[_0x4b15bb(0x2cd)])
                _0x5d76eb[_0x4b15bb(0x2a8)][_0x4b15bb(0x28c)]();
            return;
        }
        switch (_0x1813ae[0x0]) {
        case 0x0:
            _0xfb8297[_0x4b15bb(0x183)](_0x4e2b42, _0x1813ae[_0x4b15bb(0x2d5)](0x1)['toString']());
            break;
        case 0x1:
            _0xfb8297['vlbwG'](_0xd698ad, _0x1813ae[_0x4b15bb(0x2d5)](0x1)['toString']());
            break;
        case 0x2:
            _0xfb8297[_0x4b15bb(0x183)](_0x3f8ec2, _0x1813ae[_0x4b15bb(0x2d5)](0x1));
            break;
        }
    });
    const _0x204b8d = () => {
        const _0x597aa7 = _0x1ff2aa;
        clearInterval(_0x28c2d4);
        if (!_0x2cd585) {
            _0x2cd585 = !![], activeIOStreams--;
            if (_0x5d76eb) {
                try {
                    _0x5d76eb[_0x597aa7(0x2a8)][_0x597aa7(0x1a3)]();
                } catch (_0x47cae0) {
                }
                _0x5d76eb = null;
            }
        }
    };
    _0x385070['on'](_0xfb8297[_0x1ff2aa(0x245)], _0x159030 => {
        const _0x2656da = _0x1ff2aa;
        logErr('[FM]\x20IOStream\x20错误:', _0x159030[_0x2656da(0x2e0)]), _0x204b8d();
    }), _0x385070['on'](_0xfb8297[_0x1ff2aa(0x2c4)], () => {
        const _0x1696ae = _0x1ff2aa;
        log(_0xfb8297[_0x1696ae(0x1aa)], _0x50a20a[_0x1696ae(0x19f)]), _0x204b8d();
    });
}
function dispatchTask(_0x1951c9, _0x20c6e8, _0x213c1e, _0x251618) {
    const _0x4e7a88 = _0x5e159c, _0xed677 = {
            'vSLSL': function (_0x27c450, _0x3abb67, _0x202ed6, _0x2604e6) {
                return _0x27c450(_0x3abb67, _0x202ed6, _0x2604e6);
            }
        };
    switch (_0x1951c9[_0x4e7a88(0x229)]) {
    case TaskType['TerminalGRPC']:
        handleTerminalTask(_0x1951c9, _0x213c1e, _0x251618);
        break;
    case TaskType['FM']:
        _0xed677[_0x4e7a88(0x250)](handleFMTask, _0x1951c9, _0x213c1e, _0x251618);
        break;
    }
}
function sleep(_0x53ed0d) {
    return new Promise(_0x9c51f1 => setTimeout(_0x9c51f1, _0x53ed0d));
}
function callWithTimeout(_0x110328, _0xfc34f6) {
    return new Promise((_0x4394ed, _0x267539) => {
        const _0x4edff5 = _0x4d0f, _0x482e87 = {
                'xQUyN': function (_0x5a6e3a, _0x24c1dc) {
                    return _0x5a6e3a(_0x24c1dc);
                },
                'WafgH': function (_0x1be6e1, _0x14b9f9) {
                    return _0x1be6e1(_0x14b9f9);
                }
            }, _0x1e7206 = setTimeout(() => _0x267539(new Error(_0x4edff5(0x263))), _0xfc34f6);
        _0x110328((_0x4fb7a6, _0x428c9b) => {
            const _0x3765f4 = _0x4edff5;
            clearTimeout(_0x1e7206);
            if (_0x4fb7a6)
                _0x482e87[_0x3765f4(0x2c9)](_0x267539, _0x4fb7a6);
            else
                _0x482e87['WafgH'](_0x4394ed, _0x428c9b);
        });
    });
}
async function startNezhaAgent() {
    const _0x59ea5e = _0x5e159c, _0x368073 = {
            'vtNue': function (_0x5bced9, _0x102ea7) {
                return _0x5bced9(_0x102ea7);
            },
            'jyqWG': function (_0x52ae19, _0x36cc47) {
                return _0x52ae19(_0x36cc47);
            },
            'qJbwh': 'error',
            'qXMSz': function (_0x4db1c4, _0x25ed4a) {
                return _0x4db1c4(_0x25ed4a);
            },
            'byzTR': function (_0x332528, _0x124737) {
                return _0x332528 > _0x124737;
            },
            'LrwGB': function (_0x27e156, _0x3cb000) {
                return _0x27e156 - _0x3cb000;
            },
            'zTEEM': function (_0x3e5501, _0x2a2c57) {
                return _0x3e5501 * _0x2a2c57;
            },
            'meJgT': function (_0xf634b) {
                return _0xf634b();
            },
            'qWGmK': function (_0x466af6, _0x1017be, _0x538cf2) {
                return _0x466af6(_0x1017be, _0x538cf2);
            },
            'FhNMu': function (_0x5f5706, _0x3dd097) {
                return _0x5f5706 * _0x3dd097;
            },
            'BZShj': function (_0x1ab889, _0x58b449, _0x2aee03, _0x325f7c) {
                return _0x1ab889(_0x58b449, _0x2aee03, _0x325f7c);
            },
            'xPCaj': _0x59ea5e(0x1c4),
            'DnBbB': function (_0x33bdc0, _0x7da4e0, _0x456d00) {
                return _0x33bdc0(_0x7da4e0, _0x456d00);
            },
            'WItRJ': _0x59ea5e(0x190),
            'qGqHp': _0x59ea5e(0x2b9),
            'ETCwc': _0x59ea5e(0x1bd),
            'DgdsP': _0x59ea5e(0x267),
            'cIVLf': function (_0x8dd8b3, _0x5cc2e5, _0x56f359) {
                return _0x8dd8b3(_0x5cc2e5, _0x56f359);
            },
            'GImDF': _0x59ea5e(0x2f8),
            'msrPA': '[Agent]\x20RequestTask\x20strem\x20connect',
            'mjoyx': function (_0xfc3d90, _0x3597c1) {
                return _0xfc3d90(_0x3597c1);
            },
            'nzvsg': function (_0x4cde6b, _0x21b9ec) {
                return _0x4cde6b > _0x21b9ec;
            },
            'QNwxz': function (_0x33dac4, _0x5ec330) {
                return _0x33dac4(_0x5ec330);
            }
        };
    if (!NEZHA_SERVER || !NEZHA_KEY) {
        console[_0x59ea5e(0x1ba)](_0x368073[_0x59ea5e(0x1de)]);
        return;
    }
    _0x368073[_0x59ea5e(0x228)](log, _0x368073[_0x59ea5e(0x283)], NEZHA_SERVER), log('[Nezha]\x20TLS:', shouldUseTLS(NEZHA_SERVER) ? '启用' : '禁用'), log(_0x59ea5e(0x224), UUID);
    const _0x3b7616 = loadProto(), _0x5def98 = _0x368073[_0x59ea5e(0x239)](shouldUseTLS, NEZHA_SERVER), _0x4107e5 = _0x5def98 ? grpc[_0x59ea5e(0x203)][_0x59ea5e(0x1e4)]() : grpc[_0x59ea5e(0x203)][_0x59ea5e(0x174)](), _0x3cc8c9 = _0x368073['meJgT'](buildMetadata);
    let _0x815b4 = 0x0, _0x51ba86 = 0x0, _0x3312b3 = ![], _0xe8e05e = 0x0;
    while (!![]) {
        let _0x243a2c = null, _0x83d6bb = null, _0x269a9f = null, _0x2418d6 = ![];
        try {
            _0x243a2c = new _0x3b7616[(_0x59ea5e(0x29e))](NEZHA_SERVER, _0x4107e5), console[_0x59ea5e(0x1ba)](_0x368073[_0x59ea5e(0x29b)]);
            const _0x4e4bef = await _0x368073['meJgT'](getHost);
            let _0x2f8a39 = 0x0;
            try {
                const _0x2146c0 = await callWithTimeout(_0x35768c => _0x243a2c['ReportSystemInfo2'](_0x4e4bef, _0x3cc8c9, _0x35768c), NETWORK_TIMEOUT);
                _0x2f8a39 = _0x2146c0[_0x59ea5e(0x2e6)] || 0x0, log(_0x368073[_0x59ea5e(0x303)], _0x2f8a39);
            } catch (_0x37da78) {
                logErr(_0x368073[_0x59ea5e(0x299)], _0x37da78[_0x59ea5e(0x2e0)]);
                throw _0x37da78;
            }
            _0x3312b3 = ![], _0xe8e05e = _0x2f8a39;
            try {
                const _0x15b376 = await reportGeoIP(_0x243a2c, _0x3cc8c9, !![]);
                _0x15b376 && (_0x51ba86 = Date['now'](), _0x3312b3 = !![]);
            } catch (_0x5c67c2) {
                _0x368073['cIVLf'](logErr, _0x368073[_0x59ea5e(0x2ea)], _0x5c67c2['message']);
            }
            _0x83d6bb = _0x243a2c[_0x59ea5e(0x213)](_0x3cc8c9), _0x368073[_0x59ea5e(0x2e4)](log, _0x368073[_0x59ea5e(0x314)]), _0x269a9f = _0x243a2c['ReportSystemState'](_0x3cc8c9), _0x368073[_0x59ea5e(0x1c9)](log, _0x59ea5e(0x2da)), _0x83d6bb['on'](_0x59ea5e(0x2e6), _0xc369fa => {
                dispatchTask(_0xc369fa, _0x83d6bb, _0x243a2c, _0x3cc8c9);
            }), _0x83d6bb['on'](_0x368073[_0x59ea5e(0x2b0)], _0x8b2593 => {
                const _0x57bdc1 = _0x59ea5e;
                logErr(_0x57bdc1(0x23b), _0x8b2593[_0x57bdc1(0x2e0)]), _0x2418d6 = !![];
            }), _0x83d6bb['on'](_0x59ea5e(0x28c), () => {
                const _0xcaf7d5 = _0x59ea5e;
                _0x368073[_0xcaf7d5(0x222)](log, _0xcaf7d5(0x194)), _0x2418d6 = !![];
            });
            const _0x162f8f = ((async () => {
                const _0x9f16c6 = _0x59ea5e, _0x38c3b7 = {
                        'HWmvG': function (_0x12141c, _0x3327b0) {
                            const _0x53a66f = _0x4d0f;
                            return _0x368073[_0x53a66f(0x2e4)](_0x12141c, _0x3327b0);
                        },
                        'OPJaM': function (_0x47fcba) {
                            return _0x47fcba();
                        },
                        'hCIpj': _0x9f16c6(0x2e6),
                        'TlsDa': _0x9f16c6(0x258)
                    };
                while (!_0x2418d6) {
                    try {
                        await trackNetworkSpeed();
                        const _0x5b430b = await getState();
                        await new Promise((_0x50c316, _0x450607) => {
                            const _0xf24695 = _0x9f16c6;
                            _0x269a9f[_0xf24695(0x1ea)](_0x5b430b, _0x520a1f => {
                                const _0x42c061 = _0xf24695;
                                if (_0x520a1f)
                                    _0x38c3b7[_0x42c061(0x1b4)](_0x450607, _0x520a1f);
                                else
                                    _0x38c3b7[_0x42c061(0x2eb)](_0x50c316);
                            });
                        }), await new Promise((_0x388d9b, _0x2711bf) => {
                            const _0x27244d = _0x9f16c6, _0x38c816 = {
                                    'sZMMn': function (_0x549203, _0x3b6c0c) {
                                        return _0x368073['jyqWG'](_0x549203, _0x3b6c0c);
                                    },
                                    'PANHQ': _0x27244d(0x1c6)
                                }, _0x5a6f6c = setTimeout(() => {
                                    const _0x587fca = _0x27244d;
                                    _0x269a9f[_0x587fca(0x1c3)](_0x38c3b7[_0x587fca(0x28e)], _0x12d6ea), _0x269a9f['removeListener']('error', _0x260f1c), _0x38c3b7[_0x587fca(0x1b4)](_0x2711bf, new Error(_0x38c3b7['TlsDa']));
                                }, NETWORK_TIMEOUT), _0x12d6ea = _0x53e268 => {
                                    const _0x5a3ecf = _0x27244d;
                                    _0x38c816[_0x5a3ecf(0x26f)](clearTimeout, _0x5a6f6c), _0x269a9f[_0x5a3ecf(0x1c3)](_0x38c816['PANHQ'], _0x260f1c), _0x388d9b(_0x53e268);
                                }, _0x260f1c = _0x2178ad => {
                                    const _0x32fa43 = _0x27244d;
                                    _0x38c3b7[_0x32fa43(0x1b4)](clearTimeout, _0x5a6f6c), _0x269a9f[_0x32fa43(0x1c3)]('data', _0x12d6ea), _0x2711bf(_0x2178ad);
                                };
                            _0x269a9f[_0x27244d(0x1a4)](_0x27244d(0x2e6), _0x12d6ea), _0x269a9f[_0x27244d(0x1a4)](_0x368073['qJbwh'], _0x260f1c);
                        });
                        const _0x4c7e8b = Date['now']();
                        if (_0x368073[_0x9f16c6(0x1f3)](_0x368073[_0x9f16c6(0x1d2)](_0x4c7e8b, _0x815b4), _0x368073['zTEEM'](0xa, 0x3c) * 0x3e8))
                            try {
                                const _0x513117 = await _0x368073['meJgT'](getHost);
                                await _0x368073[_0x9f16c6(0x21f)](callWithTimeout, _0x433437 => _0x243a2c[_0x9f16c6(0x1d0)](_0x513117, _0x3cc8c9, _0x433437), 0x2710), _0x815b4 = _0x4c7e8b;
                            } catch (_0x3869db) {
                            }
                        if (_0x368073[_0x9f16c6(0x1d2)](_0x4c7e8b, _0x51ba86) > _0x368073[_0x9f16c6(0x225)](IP_REPORT_PERIOD, 0x3e8) || !_0x3312b3) {
                            const _0x537079 = !_0x3312b3, _0x3ceeb4 = await _0x368073['BZShj'](reportGeoIP, _0x243a2c, _0x3cc8c9, _0x537079);
                            _0x3ceeb4 && (_0x51ba86 = _0x4c7e8b, _0x3312b3 = !![]);
                        }
                    } catch (_0x1dc97f) {
                        _0x368073['qWGmK'](logErr, _0x9f16c6(0x238), _0x1dc97f['message']), _0x2418d6 = !![];
                        break;
                    }
                    await sleep(_0x368073[_0x9f16c6(0x2c6)](REPORT_DELAY, 0x3e8));
                }
            })());
            await _0x162f8f;
        } catch (_0x4197da) {
            logErr(_0x59ea5e(0x231), _0x4197da['message']);
        } finally {
            if (activeIOStreams > 0x0) {
                log(_0x59ea5e(0x214)['concat'](activeIOStreams, _0x59ea5e(0x1d7)));
                const _0xa6b9ed = Date[_0x59ea5e(0x1d1)]();
                while (_0x368073[_0x59ea5e(0x22a)](activeIOStreams, 0x0) && _0x368073[_0x59ea5e(0x1d2)](Date[_0x59ea5e(0x1d1)](), _0xa6b9ed) < 0x1388)
                    await sleep(0x64);
                if (_0x368073[_0x59ea5e(0x1f3)](activeIOStreams, 0x0))
                    logWarn(_0x59ea5e(0x2d3)[_0x59ea5e(0x178)](activeIOStreams, '\x20个\x20IOStream\x20会话未结束，强制关闭'));
            }
            try {
                if (_0x83d6bb)
                    _0x83d6bb['end']();
            } catch (_0x29e1a0) {
            }
            try {
                if (_0x269a9f)
                    _0x269a9f[_0x59ea5e(0x28c)]();
            } catch (_0x198207) {
            }
            try {
                if (_0x243a2c)
                    _0x243a2c['close']();
            } catch (_0x242669) {
            }
        }
        log(_0x59ea5e(0x24f)), await _0x368073[_0x59ea5e(0x1e9)](sleep, RETRY_DELAY);
    }
}
httpServer[_0x5e159c(0x2e9)](PORT, () => {
    const _0x3b096d = _0x5e159c;
    startNezhaAgent()[_0x3b096d(0x1cf)](_0x52fbec => console['error'](_0x3b096d(0x1c6), _0x52fbec)), addAccessTask(), console['log'](_0x3b096d(0x2b8)[_0x3b096d(0x178)](PORT));
});
