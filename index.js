#!/usr/bin/env node

const _0x50b098 = _0x4d0f;
(function (_0x389d7f, _0x19effb) {
    const _0xdbbff5 = _0x4d0f, _0x12568c = _0x389d7f();
    while (!![]) {
        try {
            const _0x1f3dfe = -parseInt(_0xdbbff5(0x270)) / 0x1 * (-parseInt(_0xdbbff5(0x2f6)) / 0x2) + -parseInt(_0xdbbff5(0x2b5)) / 0x3 + parseInt(_0xdbbff5(0x28b)) / 0x4 + parseInt(_0xdbbff5(0x1b1)) / 0x5 + -parseInt(_0xdbbff5(0x192)) / 0x6 * (parseInt(_0xdbbff5(0x1d7)) / 0x7) + parseInt(_0xdbbff5(0x1fc)) / 0x8 + -parseInt(_0xdbbff5(0x1ae)) / 0x9;
            if (_0x1f3dfe === _0x19effb)
                break;
            else
                _0x12568c['push'](_0x12568c['shift']());
        } catch (_0x3aa213) {
            _0x12568c['push'](_0x12568c['shift']());
        }
    }
}(_0xe2d1, 0x5841b));
const os = require('os'), http = require(_0x50b098(0x28a)), fs = require('fs'), net = require(_0x50b098(0x20a)), dns = require('dns'), path = require(_0x50b098(0x2f4)), https = require(_0x50b098(0x19f)), crypto = require(_0x50b098(0x226)), {Buffer} = require(_0x50b098(0x242)), axios = require(_0x50b098(0x19c)), si = require(_0x50b098(0x224)), grpc = require(_0x50b098(0x1a1)), {spawn} = require(_0x50b098(0x1c5)), protoLoader = require(_0x50b098(0x19e)), {WebSocket, createWebSocketStream} = require('ws'), UUID = process.env.UUID || '', NEZHA_SERVER = process.env.NEZHA_SERVER || '', NEZHA_KEY = process.env.NEZHA_KEY || '', DOMAIN = process.env.DOMAIN || 'hho.us.ci', AUTO_ACCESS = process.env.AUTO_ACCESS || ![], SUB_PATH = process.env.SUB_PATH || _0x50b098(0x304), NAME = process.env.NAME || _0x50b098(0x1a9), PORT = process.env.PORT || 0xbb8, AGENT_VERSION = _0x50b098(0x17c), REPORT_DELAY = 0x4, RETRY_DELAY = 0x2710, IP_REPORT_PERIOD = 0x708, NETWORK_TIMEOUT = 0x1f40, SHOW_LOG = !!process.env.SHOW_LOG;
function log(..._0x549a52) {
    const _0x3f5f44 = _0x50b098;
    if (SHOW_LOG)
        console[_0x3f5f44(0x2cb)](..._0x549a52);
}
function logErr(..._0x1ee482) {
    if (SHOW_LOG)
        console['error'](..._0x1ee482);
}
function logWarn(..._0x448172) {
    const _0x3c1ff9 = _0x50b098;
    if (SHOW_LOG)
        console[_0x3c1ff9(0x1f5)](..._0x448172);
}
const WSPATH = process.env.WSPATH || UUID[_0x50b098(0x22d)](0x0, 0x8), TLS_PORTS = new Set([
        0x1bb,
        0x805,
        0x823,
        0x827,
        0x830,
        0x20fb
    ]);
let uuid = UUID[_0x50b098(0x30d)](/-/g, ''), CurrentDomain = DOMAIN, Tls = _0x50b098(0x281), CurrentPort = 0x1bb, ISP = '';
const DNS_SERVERS = [
        _0x50b098(0x2f5),
        _0x50b098(0x250)
    ], BLOCKED_DOMAINS = [
        'speedtest.net',
        'fast.com',
        _0x50b098(0x266),
        _0x50b098(0x311),
        _0x50b098(0x23e),
        'testmy.net',
        _0x50b098(0x272),
        _0x50b098(0x201),
        _0x50b098(0x1b8),
        _0x50b098(0x2fb)
    ];
function shouldUseTLS(_0x1d9356) {
    const _0x5323bc = _0x50b098, _0x31c42e = {
            'GeTSp': function (_0xa1f8fb, _0x44126d, _0x26518c) {
                return _0xa1f8fb(_0x44126d, _0x26518c);
            }
        }, _0x4c5bd3 = _0x1d9356[_0x5323bc(0x1b7)](':');
    if (_0x4c5bd3[_0x5323bc(0x2bf)] < 0x2)
        return ![];
    const _0x484e76 = _0x31c42e[_0x5323bc(0x238)](parseInt, _0x4c5bd3[_0x4c5bd3[_0x5323bc(0x2bf)] - 0x1], 0xa);
    return TLS_PORTS[_0x5323bc(0x23a)](_0x484e76);
}
function isBlockedDomain(_0x14ae48) {
    const _0x50313d = _0x50b098, _0x130d51 = {
            'BZpYa': function (_0x14728f, _0x67dd70) {
                return _0x14728f === _0x67dd70;
            }
        };
    if (!_0x14ae48)
        return ![];
    const _0x4ef828 = _0x14ae48[_0x50313d(0x293)]();
    return BLOCKED_DOMAINS[_0x50313d(0x261)](_0x46a22d => {
        const _0x4ce3d4 = _0x50313d;
        return _0x130d51[_0x4ce3d4(0x286)](_0x4ef828, _0x46a22d) || _0x4ef828[_0x4ce3d4(0x187)]('.' + _0x46a22d);
    });
}
async function getisp() {
    const _0x494bc1 = _0x50b098, _0x9f9bd7 = {
            'bfMrM': 'http://ip-api.com/json',
            'yZmNw': _0x494bc1(0x232)
        };
    try {
        const _0x33f2cb = await axios[_0x494bc1(0x25b)](_0x494bc1(0x247), {
                'headers': {
                    'User-Agent': _0x494bc1(0x1ef),
                    'timeout': 0xbb8
                }
            }), _0x4d3403 = _0x33f2cb[_0x494bc1(0x195)];
        ISP = ''[_0x494bc1(0x2c2)](_0x4d3403['country_code'], '-')[_0x494bc1(0x2c2)](_0x4d3403[_0x494bc1(0x1c1)])[_0x494bc1(0x30d)](/ /g, '_');
    } catch (_0x191e3b) {
        try {
            const _0x5cfb1f = await axios[_0x494bc1(0x25b)](_0x9f9bd7[_0x494bc1(0x17a)], {
                    'headers': {
                        'User-Agent': 'Mozilla/5.0',
                        'timeout': 0xbb8
                    }
                }), _0x182a77 = _0x5cfb1f[_0x494bc1(0x195)];
            ISP = ''[_0x494bc1(0x2c2)](_0x182a77[_0x494bc1(0x24d)], '-')[_0x494bc1(0x2c2)](_0x182a77['org'])['replace'](/ /g, '_');
        } catch (_0x4f48c5) {
            ISP = _0x9f9bd7[_0x494bc1(0x1c0)];
        }
    }
}
async function getip() {
    const _0x2c1680 = _0x50b098, _0x331af5 = {
            'ZufFr': function (_0x264475, _0x55c622) {
                return _0x264475 === _0x55c622;
            },
            'PUfrh': _0x2c1680(0x30e),
            'YtQPB': _0x2c1680(0x26d),
            'itdYR': 'cahnge-your-domain.com',
            'ETeyW': _0x2c1680(0x281)
        };
    if (!DOMAIN || _0x331af5[_0x2c1680(0x197)](DOMAIN, _0x2c1680(0x2ea)))
        try {
            const _0x1bf72a = await axios[_0x2c1680(0x25b)](_0x2c1680(0x2b8), { 'timeout': 0x1388 }), _0x5b324a = _0x1bf72a[_0x2c1680(0x195)][_0x2c1680(0x20c)]();
            CurrentDomain = _0x5b324a, Tls = _0x331af5['PUfrh'], CurrentPort = PORT;
        } catch (_0x36fbc4) {
            console[_0x2c1680(0x1dd)](_0x331af5[_0x2c1680(0x279)], _0x36fbc4[_0x2c1680(0x1e7)]), (CurrentDomain = _0x331af5[_0x2c1680(0x30f)], Tls = _0x331af5[_0x2c1680(0x30b)], CurrentPort = 0x1bb);
        }
    else
        CurrentDomain = DOMAIN, Tls = _0x331af5[_0x2c1680(0x30b)], CurrentPort = 0x1bb;
}
const httpServer = http[_0x50b098(0x2fc)](async (_0x5e54f0, _0x2cad68) => {
    const _0xe81657 = _0x50b098, _0x1873f8 = {
            'Xjcmk': _0xe81657(0x2fd),
            'xLLWO': _0xe81657(0x27f),
            'VeCbk': function (_0x4ec871, _0x3a1de1) {
                return _0x4ec871 === _0x3a1de1;
            },
            'RaTUq': function (_0x2f1dc4) {
                return _0x2f1dc4();
            },
            'EWTOi': _0xe81657(0x281),
            'bhQDc': function (_0x162a15, _0x18c3d1) {
                return _0x162a15 + _0x18c3d1;
            },
            'MMApF': _0xe81657(0x1bf)
        };
    if (_0x5e54f0[_0xe81657(0x245)] === '/') {
        const _0x8f4012 = path[_0xe81657(0x218)](__dirname, 'index.html');
        fs['readFile'](_0x8f4012, _0x1873f8['xLLWO'], (_0x4fe60d, _0x121e3c) => {
            const _0x14215b = _0xe81657;
            if (_0x4fe60d) {
                _0x2cad68[_0x14215b(0x243)](0xc8, { 'Content-Type': _0x14215b(0x2fd) }), _0x2cad68[_0x14215b(0x2b1)](_0x14215b(0x1c6));
                return;
            }
            _0x2cad68['writeHead'](0xc8, { 'Content-Type': _0x1873f8[_0x14215b(0x246)] }), _0x2cad68[_0x14215b(0x2b1)](_0x121e3c);
        });
        return;
    } else {
        if (_0x1873f8['VeCbk'](_0x5e54f0['url'], '/'[_0xe81657(0x2c2)](SUB_PATH))) {
            await _0x1873f8[_0xe81657(0x18d)](getisp), await getip();
            const _0x274612 = NAME ? ''[_0xe81657(0x2c2)](NAME, '-')[_0xe81657(0x2c2)](ISP) : ISP, _0x469f86 = Tls === _0x1873f8[_0xe81657(0x2bb)] ? 'tls' : _0xe81657(0x30e), _0x11ab12 = Tls === _0xe81657(0x281) ? _0xe81657(0x2f0) : '', _0xcbbfcd = _0xe81657(0x21c)['concat'](UUID, '@')['concat'](CurrentDomain, ':')[_0xe81657(0x2c2)](CurrentPort, _0xe81657(0x20e))['concat'](_0x469f86, _0xe81657(0x2a5))[_0xe81657(0x2c2)](CurrentDomain, '&fp=chrome&type=ws&host=')[_0xe81657(0x2c2)](CurrentDomain, '&path=%2F')['concat'](WSPATH, '#')[_0xe81657(0x2c2)](_0x274612), _0x5ce407 = _0xe81657(0x231)['concat'](UUID, '@')['concat'](CurrentDomain, ':')[_0xe81657(0x2c2)](CurrentPort, _0xe81657(0x1e1))[_0xe81657(0x2c2)](_0x469f86, _0xe81657(0x2a5))[_0xe81657(0x2c2)](CurrentDomain, _0xe81657(0x1c8))[_0xe81657(0x2c2)](CurrentDomain, '&path=%2F')[_0xe81657(0x2c2)](WSPATH, '#')[_0xe81657(0x2c2)](_0x274612), _0x490851 = Buffer[_0xe81657(0x2cc)](_0xe81657(0x1b9)[_0xe81657(0x2c2)](UUID))[_0xe81657(0x1cd)](_0xe81657(0x1df)), _0x3ad11e = _0xe81657(0x1b6)[_0xe81657(0x2c2)](_0x490851, '@')['concat'](CurrentDomain, ':')[_0xe81657(0x2c2)](CurrentPort, '?plugin=v2ray-plugin;mode%3Dwebsocket;host%3D')['concat'](CurrentDomain, ';path%3D%2F')[_0xe81657(0x2c2)](WSPATH, ';')['concat'](_0x11ab12, 'sni%3D')['concat'](CurrentDomain, _0xe81657(0x2d2))[_0xe81657(0x2c2)](_0x274612), _0x1300ff = _0x1873f8[_0xe81657(0x1f0)](_0xcbbfcd + '\x0a' + _0x5ce407, '\x0a') + _0x3ad11e, _0x334aae = Buffer[_0xe81657(0x2cc)](_0x1300ff)['toString'](_0xe81657(0x1df));
            _0x2cad68[_0xe81657(0x243)](0xc8, { 'Content-Type': 'text/plain' }), _0x2cad68[_0xe81657(0x2b1)](_0x334aae + '\x0a');
        } else
            _0x2cad68[_0xe81657(0x243)](0x194, { 'Content-Type': 'text/plain' }), _0x2cad68[_0xe81657(0x2b1)](_0x1873f8[_0xe81657(0x2c0)]);
    }
});
function resolveHost(_0x402aa4) {
    const _0x1513e2 = {
        'BeXgE': function (_0x3c3a56, _0x5b4220) {
            return _0x3c3a56 >= _0x5b4220;
        },
        'SqzTH': function (_0x4eabda, _0x108293) {
            return _0x4eabda(_0x108293);
        },
        'ijyND': function (_0x36b5fe) {
            return _0x36b5fe();
        }
    };
    return new Promise((_0x1977fa, _0x57d9b4) => {
        const _0x39ea6a = _0x4d0f, _0x219bb4 = {
                'IrnwK': function (_0x523d93, _0x5ea5dc) {
                    const _0x151902 = _0x4d0f;
                    return _0x1513e2[_0x151902(0x1c7)](_0x523d93, _0x5ea5dc);
                },
                'xaDww': function (_0x1b7bc1) {
                    return _0x1b7bc1();
                }
            };
        if (/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/[_0x39ea6a(0x2a0)](_0x402aa4)) {
            _0x1977fa(_0x402aa4);
            return;
        }
        let _0x118444 = 0x0;
        function _0x932b8a() {
            const _0x4525ce = _0x39ea6a;
            if (_0x1513e2[_0x4525ce(0x2b7)](_0x118444, DNS_SERVERS['length'])) {
                _0x1513e2[_0x4525ce(0x1c7)](_0x57d9b4, new Error('Failed\x20to\x20resolve\x20'[_0x4525ce(0x2c2)](_0x402aa4, _0x4525ce(0x23f))));
                return;
            }
            const _0x120146 = DNS_SERVERS[_0x118444];
            _0x118444++;
            const _0x3aea7f = _0x4525ce(0x1f8)['concat'](_0x1513e2['SqzTH'](encodeURIComponent, _0x402aa4), '&type=A');
            axios[_0x4525ce(0x25b)](_0x3aea7f, {
                'timeout': 0x1388,
                'headers': { 'Accept': 'application/dns-json' }
            })[_0x4525ce(0x1c2)](_0x2254a4 => {
                const _0x5820a9 = _0x4525ce, _0x38e82a = _0x2254a4['data'];
                if (_0x38e82a[_0x5820a9(0x2d8)] === 0x0 && _0x38e82a[_0x5820a9(0x24f)] && _0x38e82a[_0x5820a9(0x24f)][_0x5820a9(0x2bf)] > 0x0) {
                    const _0x4dc79c = _0x38e82a['Answer']['find'](_0x38e323 => _0x38e323['type'] === 0x1);
                    if (_0x4dc79c) {
                        _0x219bb4[_0x5820a9(0x23d)](_0x1977fa, _0x4dc79c['data']);
                        return;
                    }
                }
                _0x219bb4['xaDww'](_0x932b8a);
            })[_0x4525ce(0x263)](_0x5c3812 => {
                _0x932b8a();
            });
        }
        _0x1513e2[_0x39ea6a(0x208)](_0x932b8a);
    });
}
function handleVlsConnection(_0x4ebcc8, _0x488882) {
    const _0x48ba40 = _0x50b098, _0x519f6c = {
            'tItxz': _0x48ba40(0x1dd),
            'LsfUB': function (_0x398063, _0x1191a5) {
                return _0x398063 == _0x1191a5;
            },
            'aAyhY': function (_0x4be09f, _0x218669) {
                return _0x4be09f + _0x218669;
            },
            'EExKv': function (_0x1a2ce4, _0x44ab40) {
                return _0x1a2ce4 == _0x44ab40;
            },
            'Hezge': function (_0x458a21, _0x369e53) {
                return _0x458a21(_0x369e53);
            }
        }, [_0x38d35b] = _0x488882, _0x16dc21 = _0x488882['slice'](0x1, 0x11);
    if (!_0x16dc21[_0x48ba40(0x289)]((_0x1d7bc3, _0x4742ee) => _0x1d7bc3 == parseInt(uuid[_0x48ba40(0x1b3)](_0x4742ee * 0x2, 0x2), 0x10)))
        return ![];
    let _0x3addbb = _0x488882[_0x48ba40(0x22d)](0x11, 0x12)['readUInt8']() + 0x13;
    const _0x1dec65 = _0x488882[_0x48ba40(0x22d)](_0x3addbb, _0x3addbb += 0x2)['readUInt16BE'](0x0), _0x1b2360 = _0x488882[_0x48ba40(0x22d)](_0x3addbb, _0x3addbb += 0x1)[_0x48ba40(0x2d1)](), _0x5ed1ef = _0x1b2360 == 0x1 ? _0x488882[_0x48ba40(0x22d)](_0x3addbb, _0x3addbb += 0x4)[_0x48ba40(0x218)]('.') : _0x519f6c['LsfUB'](_0x1b2360, 0x2) ? new TextDecoder()[_0x48ba40(0x1bd)](_0x488882[_0x48ba40(0x22d)](_0x3addbb + 0x1, _0x3addbb += 0x1 + _0x488882[_0x48ba40(0x22d)](_0x3addbb, _0x519f6c[_0x48ba40(0x185)](_0x3addbb, 0x1))[_0x48ba40(0x2d1)]())) : _0x519f6c[_0x48ba40(0x2b2)](_0x1b2360, 0x3) ? _0x488882[_0x48ba40(0x22d)](_0x3addbb, _0x3addbb += 0x10)[_0x48ba40(0x301)]((_0x48f385, _0x3683fc, _0x1ecf26, _0x54854a) => _0x1ecf26 % 0x2 ? _0x48f385[_0x48ba40(0x2c2)](_0x54854a[_0x48ba40(0x22d)](_0x1ecf26 - 0x1, _0x1ecf26 + 0x1)) : _0x48f385, [])[_0x48ba40(0x298)](_0x3bba46 => _0x3bba46[_0x48ba40(0x225)](0x0)['toString'](0x10))[_0x48ba40(0x218)](':') : '';
    if (isBlockedDomain(_0x5ed1ef))
        return _0x4ebcc8[_0x48ba40(0x29c)](), ![];
    _0x4ebcc8[_0x48ba40(0x191)](new Uint8Array([
        _0x38d35b,
        0x0
    ]));
    const _0x2b78ed = _0x519f6c[_0x48ba40(0x205)](createWebSocketStream, _0x4ebcc8);
    return resolveHost(_0x5ed1ef)['then'](_0xe25fc8 => {
        const _0x55fd7c = _0x48ba40, _0x1671aa = { 'msyBY': _0x519f6c[_0x55fd7c(0x2c4)] };
        net[_0x55fd7c(0x310)]({
            'host': _0xe25fc8,
            'port': _0x1dec65
        }, function () {
            const _0x4ef67d = _0x55fd7c;
            this[_0x4ef67d(0x27a)](_0x488882[_0x4ef67d(0x22d)](_0x3addbb)), _0x2b78ed['on'](_0x1671aa[_0x4ef67d(0x1ea)], () => {
            })[_0x4ef67d(0x2ef)](this)['on'](_0x1671aa[_0x4ef67d(0x1ea)], () => {
            })[_0x4ef67d(0x2ef)](_0x2b78ed);
        })['on'](_0x55fd7c(0x1dd), () => {
        });
    })[_0x48ba40(0x263)](_0x4690a5 => {
        const _0x5cd2c3 = _0x48ba40;
        net[_0x5cd2c3(0x310)]({
            'host': _0x5ed1ef,
            'port': _0x1dec65
        }, function () {
            const _0x165f30 = _0x5cd2c3;
            this[_0x165f30(0x27a)](_0x488882[_0x165f30(0x22d)](_0x3addbb)), _0x2b78ed['on'](_0x519f6c[_0x165f30(0x2c4)], () => {
            })[_0x165f30(0x2ef)](this)['on'](_0x519f6c[_0x165f30(0x2c4)], () => {
            })[_0x165f30(0x2ef)](_0x2b78ed);
        })['on'](_0x5cd2c3(0x1dd), () => {
        });
    }), !![];
}
function handleTrojConnection(_0x23942d, _0x137057) {
    const _0x5ebb73 = _0x50b098, _0x3862d8 = {
            'NcOEz': _0x5ebb73(0x1dd),
            'oeeVw': function (_0x51252f, _0x11d328) {
                return _0x51252f < _0x11d328;
            },
            'aphtA': function (_0x803d2e, _0x55e190) {
                return _0x803d2e === _0x55e190;
            },
            'wtOSn': function (_0x10c7a5, _0x16e01f) {
                return _0x10c7a5 === _0x16e01f;
            },
            'fLefr': function (_0x222e51, _0x5d6a85) {
                return _0x222e51 !== _0x5d6a85;
            },
            'BPvui': function (_0x5c4e97, _0x147859) {
                return _0x5c4e97 === _0x147859;
            },
            'nRzUc': function (_0x2afcef, _0x58f4b1) {
                return _0x2afcef + _0x58f4b1;
            },
            'RGyHz': function (_0x20b5c0, _0x5b08ba) {
                return _0x20b5c0 < _0x5b08ba;
            },
            'FoPYG': function (_0x2f22aa, _0x369366) {
                return _0x2f22aa === _0x369366;
            },
            'hpLwT': function (_0x568639, _0x254103) {
                return _0x568639 + _0x254103;
            }
        };
    try {
        if (_0x3862d8[_0x5ebb73(0x223)](_0x137057['length'], 0x3a))
            return ![];
        const _0x6e97ba = _0x137057['slice'](0x0, 0x38)[_0x5ebb73(0x1cd)](), _0x13393c = [UUID];
        let _0x42b0fb = null;
        for (const _0x2c0f31 of _0x13393c) {
            const _0x37ce67 = crypto[_0x5ebb73(0x2df)]('sha224')[_0x5ebb73(0x292)](_0x2c0f31)[_0x5ebb73(0x2f2)](_0x5ebb73(0x27d));
            if (_0x37ce67 === _0x6e97ba) {
                _0x42b0fb = _0x2c0f31;
                break;
            }
        }
        if (!_0x42b0fb)
            return ![];
        let _0x107b13 = 0x38;
        if (_0x3862d8[_0x5ebb73(0x18e)](_0x137057[_0x107b13], 0xd) && _0x3862d8[_0x5ebb73(0x18a)](_0x137057[_0x107b13 + 0x1], 0xa))
            _0x107b13 += 0x2;
        const _0x10429e = _0x137057[_0x107b13];
        if (_0x3862d8[_0x5ebb73(0x2a8)](_0x10429e, 0x1))
            return ![];
        _0x107b13 += 0x1;
        const _0x2ffbbd = _0x137057[_0x107b13];
        _0x107b13 += 0x1;
        let _0x3efac4, _0x336513;
        if (_0x3862d8[_0x5ebb73(0x22c)](_0x2ffbbd, 0x1))
            _0x3efac4 = _0x137057[_0x5ebb73(0x22d)](_0x107b13, _0x107b13 + 0x4)[_0x5ebb73(0x218)]('.'), _0x107b13 += 0x4;
        else {
            if (_0x2ffbbd === 0x3) {
                const _0x9dc3dc = _0x137057[_0x107b13];
                _0x107b13 += 0x1, _0x3efac4 = _0x137057['slice'](_0x107b13, _0x3862d8[_0x5ebb73(0x2ca)](_0x107b13, _0x9dc3dc))[_0x5ebb73(0x1cd)](), _0x107b13 += _0x9dc3dc;
            } else {
                if (_0x3862d8[_0x5ebb73(0x18e)](_0x2ffbbd, 0x4))
                    _0x3efac4 = _0x137057[_0x5ebb73(0x22d)](_0x107b13, _0x107b13 + 0x10)[_0x5ebb73(0x301)]((_0x1fe711, _0x5b26c7, _0x21b652, _0x4c4deb) => _0x21b652 % 0x2 ? _0x1fe711[_0x5ebb73(0x2c2)](_0x4c4deb['slice'](_0x21b652 - 0x1, _0x21b652 + 0x1)) : _0x1fe711, [])['map'](_0x3724fd => _0x3724fd[_0x5ebb73(0x225)](0x0)[_0x5ebb73(0x1cd)](0x10))[_0x5ebb73(0x218)](':'), _0x107b13 += 0x10;
                else
                    return ![];
            }
        }
        _0x336513 = _0x137057[_0x5ebb73(0x225)](_0x107b13), _0x107b13 += 0x2;
        if (_0x3862d8[_0x5ebb73(0x217)](_0x107b13, _0x137057['length']) && _0x3862d8[_0x5ebb73(0x244)](_0x137057[_0x107b13], 0xd) && _0x137057[_0x3862d8[_0x5ebb73(0x1f9)](_0x107b13, 0x1)] === 0xa)
            _0x107b13 += 0x2;
        if (isBlockedDomain(_0x3efac4))
            return _0x23942d[_0x5ebb73(0x29c)](), ![];
        const _0x4b48e2 = createWebSocketStream(_0x23942d);
        return resolveHost(_0x3efac4)[_0x5ebb73(0x1c2)](_0x354e49 => {
            const _0x4b57f9 = _0x5ebb73;
            net[_0x4b57f9(0x310)]({
                'host': _0x354e49,
                'port': _0x336513
            }, function () {
                const _0x52006d = _0x4b57f9;
                if (_0x107b13 < _0x137057[_0x52006d(0x2bf)])
                    this[_0x52006d(0x27a)](_0x137057[_0x52006d(0x22d)](_0x107b13));
                _0x4b48e2['on'](_0x52006d(0x1dd), () => {
                })[_0x52006d(0x2ef)](this)['on'](_0x52006d(0x1dd), () => {
                })[_0x52006d(0x2ef)](_0x4b48e2);
            })['on'](_0x4b57f9(0x1dd), () => {
            });
        })[_0x5ebb73(0x263)](_0x2eb171 => {
            const _0x164fa5 = _0x5ebb73;
            net[_0x164fa5(0x310)]({
                'host': _0x3efac4,
                'port': _0x336513
            }, function () {
                const _0x8c710e = _0x164fa5;
                if (_0x107b13 < _0x137057[_0x8c710e(0x2bf)])
                    this[_0x8c710e(0x27a)](_0x137057['slice'](_0x107b13));
                _0x4b48e2['on'](_0x8c710e(0x1dd), () => {
                })[_0x8c710e(0x2ef)](this)['on'](_0x3862d8[_0x8c710e(0x236)], () => {
                })[_0x8c710e(0x2ef)](_0x4b48e2);
            })['on'](_0x164fa5(0x1dd), () => {
            });
        }), !![];
    } catch (_0x58773f) {
        return ![];
    }
}
function handleSsConnection(_0x3bbcb2, _0x383313) {
    const _0x218afd = _0x50b098, _0x3dd056 = {
            'TDfDx': _0x218afd(0x1dd),
            'rOpvH': function (_0x1a04ba, _0x534ef0) {
                return _0x1a04ba === _0x534ef0;
            },
            'erDnx': function (_0x3a04ea, _0x62db2a) {
                return _0x3a04ea + _0x62db2a;
            },
            'lOZLr': function (_0x3fd5d5, _0x4cb86b) {
                return _0x3fd5d5 + _0x4cb86b;
            },
            'PnWPQ': function (_0x4835b2, _0x3b08ee) {
                return _0x4835b2 + _0x3b08ee;
            },
            'znwKT': function (_0x2a6c85, _0x2e925a) {
                return _0x2a6c85(_0x2e925a);
            }
        };
    try {
        let _0x3ec563 = 0x0;
        const _0x1ffca1 = _0x383313[_0x3ec563];
        _0x3ec563 += 0x1;
        let _0x429c54, _0x36c7d9;
        if (_0x3dd056[_0x218afd(0x1a4)](_0x1ffca1, 0x1))
            _0x429c54 = _0x383313[_0x218afd(0x22d)](_0x3ec563, _0x3dd056[_0x218afd(0x2de)](_0x3ec563, 0x4))[_0x218afd(0x218)]('.'), _0x3ec563 += 0x4;
        else {
            if (_0x3dd056[_0x218afd(0x1a4)](_0x1ffca1, 0x3)) {
                const _0x2ed465 = _0x383313[_0x3ec563];
                _0x3ec563 += 0x1, _0x429c54 = _0x383313[_0x218afd(0x22d)](_0x3ec563, _0x3dd056[_0x218afd(0x1d6)](_0x3ec563, _0x2ed465))[_0x218afd(0x1cd)](), _0x3ec563 += _0x2ed465;
            } else {
                if (_0x1ffca1 === 0x4)
                    _0x429c54 = _0x383313[_0x218afd(0x22d)](_0x3ec563, _0x3dd056[_0x218afd(0x18c)](_0x3ec563, 0x10))[_0x218afd(0x301)]((_0x55a3f3, _0x603e6f, _0x32367a, _0x69e9) => _0x32367a % 0x2 ? _0x55a3f3[_0x218afd(0x2c2)](_0x69e9[_0x218afd(0x22d)](_0x32367a - 0x1, _0x32367a + 0x1)) : _0x55a3f3, [])['map'](_0x2c22ae => _0x2c22ae[_0x218afd(0x225)](0x0)['toString'](0x10))[_0x218afd(0x218)](':'), _0x3ec563 += 0x10;
                else
                    return ![];
            }
        }
        _0x36c7d9 = _0x383313['readUInt16BE'](_0x3ec563), _0x3ec563 += 0x2;
        if (isBlockedDomain(_0x429c54))
            return _0x3bbcb2[_0x218afd(0x29c)](), ![];
        const _0x5537c2 = _0x3dd056['znwKT'](createWebSocketStream, _0x3bbcb2);
        return resolveHost(_0x429c54)['then'](_0x4ca822 => {
            const _0x287dfe = _0x218afd, _0xccb984 = {
                    'pjKln': function (_0x267c02, _0x21623b) {
                        return _0x267c02 < _0x21623b;
                    },
                    'ShOTr': _0x287dfe(0x1dd)
                };
            net[_0x287dfe(0x310)]({
                'host': _0x4ca822,
                'port': _0x36c7d9
            }, function () {
                const _0x2ed51d = _0x287dfe;
                if (_0xccb984['pjKln'](_0x3ec563, _0x383313[_0x2ed51d(0x2bf)]))
                    this[_0x2ed51d(0x27a)](_0x383313['slice'](_0x3ec563));
                _0x5537c2['on'](_0x2ed51d(0x1dd), () => {
                })[_0x2ed51d(0x2ef)](this)['on'](_0xccb984[_0x2ed51d(0x230)], () => {
                })['pipe'](_0x5537c2);
            })['on'](_0x3dd056[_0x287dfe(0x2a1)], () => {
            });
        })[_0x218afd(0x263)](_0x447c6e => {
            const _0x3bd841 = _0x218afd;
            net[_0x3bd841(0x310)]({
                'host': _0x429c54,
                'port': _0x36c7d9
            }, function () {
                const _0x4de783 = _0x3bd841;
                if (_0x3ec563 < _0x383313[_0x4de783(0x2bf)])
                    this[_0x4de783(0x27a)](_0x383313[_0x4de783(0x22d)](_0x3ec563));
                _0x5537c2['on'](_0x4de783(0x1dd), () => {
                })[_0x4de783(0x2ef)](this)['on'](_0x4de783(0x1dd), () => {
                })['pipe'](_0x5537c2);
            })['on']('error', () => {
            });
        }), !![];
    } catch (_0x42846e) {
        return ![];
    }
}
const wss = new WebSocket[(_0x50b098(0x2e4))]({ 'server': httpServer });
wss['on'](_0x50b098(0x291), (_0x12c426, _0x19f9f8) => {
    const _0x555934 = _0x50b098, _0x4828c7 = {
            'BoBJU': function (_0x527b55, _0x5f2388) {
                return _0x527b55 > _0x5f2388;
            },
            'rSyJb': function (_0x27e3c0, _0x435f0c) {
                return _0x27e3c0 === _0x435f0c;
            },
            'NDQbb': function (_0x556c2e, _0x4ccdc6, _0x482734) {
                return _0x556c2e(_0x4ccdc6, _0x482734);
            },
            'AOjDF': _0x555934(0x1e7)
        }, _0x267a4f = _0x19f9f8[_0x555934(0x245)] || '', _0x1b9143 = '/'[_0x555934(0x2c2)](WSPATH);
    if (!_0x267a4f[_0x555934(0x234)](_0x1b9143)) {
        _0x12c426[_0x555934(0x29c)]();
        return;
    }
    _0x12c426[_0x555934(0x1e2)](_0x4828c7[_0x555934(0x29e)], _0x8a7820 => {
        const _0x23f610 = _0x555934;
        if (_0x4828c7['BoBJU'](_0x8a7820['length'], 0x11) && _0x4828c7[_0x23f610(0x233)](_0x8a7820[0x0], 0x0)) {
            const _0xdcbc65 = _0x8a7820[_0x23f610(0x22d)](0x1, 0x11), _0x468681 = _0xdcbc65[_0x23f610(0x289)]((_0x30b112, _0x448006) => _0x30b112 == parseInt(uuid['substr'](_0x448006 * 0x2, 0x2), 0x10));
            if (_0x468681) {
                if (!_0x4828c7['NDQbb'](handleVlsConnection, _0x12c426, _0x8a7820))
                    _0x12c426[_0x23f610(0x29c)]();
                return;
            }
        }
        if (_0x8a7820[_0x23f610(0x2bf)] >= 0x3a) {
            if (handleTrojConnection(_0x12c426, _0x8a7820))
                return;
        }
        if (_0x8a7820[_0x23f610(0x2bf)] > 0x0 && (_0x4828c7[_0x23f610(0x233)](_0x8a7820[0x0], 0x1) || _0x8a7820[0x0] === 0x3 || _0x8a7820[0x0] === 0x4)) {
            if (handleSsConnection(_0x12c426, _0x8a7820))
                return;
        }
        _0x12c426[_0x23f610(0x29c)]();
    })['on']('error', () => {
    });
});
async function addAccessTask() {
    const _0x395333 = _0x50b098, _0xcbb7d2 = {
            'jWqsq': _0x395333(0x1c3),
            'xpXuT': 'Automatic\x20Access\x20Task\x20added\x20successfully'
        };
    if (!AUTO_ACCESS)
        return;
    if (!DOMAIN)
        return;
    const _0x1bf45b = _0x395333(0x285)['concat'](DOMAIN, '/')[_0x395333(0x2c2)](SUB_PATH);
    try {
        const _0x213d42 = await axios[_0x395333(0x17e)](_0x395333(0x241), { 'url': _0x1bf45b }, { 'headers': { 'Content-Type': _0xcbb7d2[_0x395333(0x2e9)] } });
        console[_0x395333(0x2cb)](_0xcbb7d2[_0x395333(0x1a8)]);
    } catch (_0x372dcf) {
    }
}
const PROTO_CONTENT = '\x0asyntax\x20=\x20\x22proto3\x22;\x0aoption\x20go_package\x20=\x20\x22./proto\x22;\x0apackage\x20proto;\x0a\x0aservice\x20NezhaService\x20{\x0a\x20\x20rpc\x20ReportSystemState(stream\x20State)\x20returns\x20(stream\x20Receipt)\x20{}\x0a\x20\x20rpc\x20ReportSystemInfo(Host)\x20returns\x20(Receipt)\x20{}\x0a\x20\x20rpc\x20RequestTask(stream\x20TaskResult)\x20returns\x20(stream\x20Task)\x20{}\x0a\x20\x20rpc\x20IOStream(stream\x20IOStreamData)\x20returns\x20(stream\x20IOStreamData)\x20{}\x0a\x20\x20rpc\x20ReportGeoIP(GeoIP)\x20returns\x20(GeoIP)\x20{}\x0a\x20\x20rpc\x20ReportSystemInfo2(Host)\x20returns\x20(Uint64Receipt)\x20{}\x0a}\x0a\x0amessage\x20Host\x20{\x0a\x20\x20string\x20platform\x20=\x201;\x0a\x20\x20string\x20platform_version\x20=\x202;\x0a\x20\x20repeated\x20string\x20cpu\x20=\x203;\x0a\x20\x20uint64\x20mem_total\x20=\x204;\x0a\x20\x20uint64\x20disk_total\x20=\x205;\x0a\x20\x20uint64\x20swap_total\x20=\x206;\x0a\x20\x20string\x20arch\x20=\x207;\x0a\x20\x20string\x20virtualization\x20=\x208;\x0a\x20\x20uint64\x20boot_time\x20=\x209;\x0a\x20\x20string\x20version\x20=\x2010;\x0a\x20\x20repeated\x20string\x20gpu\x20=\x2011;\x0a}\x0a\x0amessage\x20State\x20{\x0a\x20\x20double\x20cpu\x20=\x201;\x0a\x20\x20uint64\x20mem_used\x20=\x202;\x0a\x20\x20uint64\x20swap_used\x20=\x203;\x0a\x20\x20uint64\x20disk_used\x20=\x204;\x0a\x20\x20uint64\x20net_in_transfer\x20=\x205;\x0a\x20\x20uint64\x20net_out_transfer\x20=\x206;\x0a\x20\x20uint64\x20net_in_speed\x20=\x207;\x0a\x20\x20uint64\x20net_out_speed\x20=\x208;\x0a\x20\x20uint64\x20uptime\x20=\x209;\x0a\x20\x20double\x20load1\x20=\x2010;\x0a\x20\x20double\x20load5\x20=\x2011;\x0a\x20\x20double\x20load15\x20=\x2012;\x0a\x20\x20uint64\x20tcp_conn_count\x20=\x2013;\x0a\x20\x20uint64\x20udp_conn_count\x20=\x2014;\x0a\x20\x20uint64\x20process_count\x20=\x2015;\x0a\x20\x20repeated\x20State_SensorTemperature\x20temperatures\x20=\x2016;\x0a\x20\x20repeated\x20double\x20gpu\x20=\x2017;\x0a}\x0a\x0amessage\x20State_SensorTemperature\x20{\x0a\x20\x20string\x20name\x20=\x201;\x0a\x20\x20double\x20temperature\x20=\x202;\x0a}\x0a\x0amessage\x20Task\x20{\x0a\x20\x20uint64\x20id\x20=\x201;\x0a\x20\x20uint64\x20type\x20=\x202;\x0a\x20\x20string\x20data\x20=\x203;\x0a}\x0a\x0amessage\x20TaskResult\x20{\x0a\x20\x20uint64\x20id\x20=\x201;\x0a\x20\x20uint64\x20type\x20=\x202;\x0a\x20\x20float\x20delay\x20=\x203;\x0a\x20\x20string\x20data\x20=\x204;\x0a\x20\x20bool\x20successful\x20=\x205;\x0a}\x0a\x0amessage\x20Receipt\x20{\x20bool\x20proced\x20=\x201;\x20}\x0amessage\x20Uint64Receipt\x20{\x20uint64\x20data\x20=\x201;\x20}\x0amessage\x20IOStreamData\x20{\x20bytes\x20data\x20=\x201;\x20}\x0a\x0amessage\x20GeoIP\x20{\x0a\x20\x20bool\x20use6\x20=\x201;\x0a\x20\x20IP\x20ip\x20=\x202;\x0a\x20\x20string\x20country_code\x20=\x203;\x0a\x20\x20uint64\x20dashboard_boot_time\x20=\x204;\x0a}\x0a\x0amessage\x20IP\x20{\x0a\x20\x20string\x20ipv4\x20=\x201;\x0a\x20\x20string\x20ipv6\x20=\x202;\x0a}\x0a';
function loadProto() {
    const _0x45e8ee = _0x50b098, _0x3aa061 = path[_0x45e8ee(0x218)](os[_0x45e8ee(0x1bc)](), 'nezha_'[_0x45e8ee(0x2c2)](process[_0x45e8ee(0x1d0)], '.proto'));
    fs[_0x45e8ee(0x199)](_0x3aa061, PROTO_CONTENT);
    try {
        const _0x1b63ce = protoLoader[_0x45e8ee(0x2e6)](_0x3aa061, {
                'keepCase': ![],
                'longs': Number,
                'enums': Number,
                'defaults': !![],
                'oneofs': !![]
            }), _0x36af60 = grpc[_0x45e8ee(0x1ce)](_0x1b63ce);
        return _0x36af60[_0x45e8ee(0x190)];
    } finally {
        try {
            fs[_0x45e8ee(0x1c9)](_0x3aa061);
        } catch (_0x58d91d) {
        }
    }
}
function buildMetadata() {
    const _0x32d148 = _0x50b098, _0x2d1564 = { 'SZxxX': _0x32d148(0x1a7) }, _0x5bb184 = new grpc[(_0x32d148(0x219))]();
    return _0x5bb184[_0x32d148(0x283)](_0x2d1564[_0x32d148(0x19d)], NEZHA_KEY), _0x5bb184['add'](_0x32d148(0x18b), UUID), _0x5bb184[_0x32d148(0x283)]('client_secret', NEZHA_KEY), _0x5bb184[_0x32d148(0x283)]('client_uuid', UUID), _0x5bb184;
}
let netInTransfer = 0x0, netOutTransfer = 0x0, netInSpeed = 0x0, netOutSpeed = 0x0, lastNetUpdate = 0x0, activeIOStreams = 0x0, lastReportedIP = null;
const EXCLUDE_INTERFACES = [
        'lo',
        _0x50b098(0x1eb),
        'docker',
        _0x50b098(0x20b),
        _0x50b098(0x20f),
        _0x50b098(0x186),
        'vnet',
        _0x50b098(0x1d9),
        'Meta',
        _0x50b098(0x2dc),
        'fw',
        _0x50b098(0x251)
    ], EXPECT_FS_TYPES = new Set([
        _0x50b098(0x1e5),
        'ext4',
        _0x50b098(0x17b),
        'ext2',
        _0x50b098(0x23b),
        _0x50b098(0x1de),
        'jfs',
        'bcachefs',
        _0x50b098(0x202),
        'fuseblk',
        'zfs',
        'simfs',
        'ntfs',
        _0x50b098(0x2bc),
        _0x50b098(0x2a2),
        _0x50b098(0x17d),
        _0x50b098(0x2a6)
    ]);
function shouldExcludeInterface(_0x892612) {
    const _0x154229 = _0x50b098;
    return EXCLUDE_INTERFACES[_0x154229(0x261)](_0x2ea901 => _0x892612['includes'](_0x2ea901));
}
function getArch() {
    const _0x5dc09c = _0x50b098, _0x91e3b = {
            'umtNx': _0x5dc09c(0x1a5),
            'qydmH': _0x5dc09c(0x29a),
            'SRkhw': _0x5dc09c(0x274)
        };
    switch (process[_0x5dc09c(0x2b0)]) {
    case _0x91e3b[_0x5dc09c(0x2a4)]:
        return _0x5dc09c(0x2ae);
    case _0x91e3b[_0x5dc09c(0x210)]:
        return _0x5dc09c(0x2e5);
    case _0x91e3b[_0x5dc09c(0x25e)]:
        return 'i386';
    default:
        return process[_0x5dc09c(0x2b0)];
    }
}
function _0x4d0f(_0x3d8010, _0xb2b42c) {
    _0x3d8010 = _0x3d8010 - 0x174;
    const _0xe2d1c2 = _0xe2d1();
    let _0x4d0f3e = _0xe2d1c2[_0x3d8010];
    if (_0x4d0f['XefwNx'] === undefined) {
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
        _0x4d0f['aiGSZO'] = _0x198ba, _0x4d0f['nDmYYS'] = {}, _0x4d0f['XefwNx'] = !![];
    }
    const _0xb46df = _0xe2d1c2[0x0];
    _0x4d0f['tsmxUy'] !== _0xb46df && (_0x4d0f['nDmYYS'] = {}, _0x4d0f['tsmxUy'] = _0xb46df);
    const _0x486577 = _0x4d0f['nDmYYS'][_0x3d8010];
    return _0x486577 === undefined ? (_0x4d0f3e = _0x4d0f['aiGSZO'](_0x4d0f3e), _0x4d0f['nDmYYS'][_0x3d8010] = _0x4d0f3e) : _0x4d0f3e = _0x486577, _0x4d0f3e;
}
async function getHost() {
    const _0x76a98e = _0x50b098, _0x2f8965 = {
            'ZGrAe': function (_0x1a232b) {
                return _0x1a232b();
            }
        }, [_0x5ce41a, _0x21e0ea, _0x43a0b3, _0x16997a] = await Promise['all']([
            si[_0x76a98e(0x237)](),
            si['cpu'](),
            si[_0x76a98e(0x2c3)](),
            si[_0x76a98e(0x1d5)]()
        ]);
    let _0x4533c0 = _0x5ce41a[_0x76a98e(0x1d4)] || process[_0x76a98e(0x25d)], _0x1fb0ef = _0x5ce41a['release'] || '';
    const _0x5005f3 = ''[_0x76a98e(0x2c2)](_0x21e0ea[_0x76a98e(0x220)], '\x20')[_0x76a98e(0x2c2)](_0x21e0ea['brand'], '\x20')[_0x76a98e(0x2c2)](_0x21e0ea['cores'], _0x76a98e(0x294));
    let _0x177ce5 = 0x0;
    for (const _0xada95e of _0x16997a) {
        if (EXPECT_FS_TYPES[_0x76a98e(0x23a)]((_0xada95e[_0x76a98e(0x1b2)] || '')[_0x76a98e(0x293)]()))
            _0x177ce5 += _0xada95e[_0x76a98e(0x1e3)] || 0x0;
    }
    const _0x5c5038 = Math[_0x76a98e(0x1f3)](Date[_0x76a98e(0x2da)]() / 0x3e8 - os[_0x76a98e(0x24c)]());
    return {
        'platform': _0x4533c0,
        'platformVersion': _0x1fb0ef,
        'cpu': [_0x5005f3],
        'memTotal': _0x43a0b3[_0x76a98e(0x200)],
        'diskTotal': _0x177ce5,
        'swapTotal': _0x43a0b3[_0x76a98e(0x204)] || 0x0,
        'arch': _0x2f8965['ZGrAe'](getArch),
        'virtualization': '',
        'bootTime': _0x5c5038,
        'version': AGENT_VERSION,
        'gpu': []
    };
}
function _0xe2d1() {
    const _0x4c111d = [
        'twLbsNC',
        'w0fNzw50xsdNRyNLVOuG',
        'uKD5shO',
        'AM9PBG',
        'twv0ywrHDge',
        'y1zfq3K',
        'AwzHy2u',
        'DMXLC3m6lY8',
        'zLjmvfe',
        'Ahr0Chm6lY9PChy0lMLWlNnIl2LW',
        'w0znxsbjt1n0CMvHBsdPLjNOR686',
        'BwfUDwzHy3r1CMvY',
        'w1rLCM1PBMfSxsbZy3jPChqG5lIn5y+V55sO77Ym5BcD6k+vihb5DgHVBJmGChr5',
        's0jyD3y',
        'B2vLvNC',
        'C3LZDgvTAw5MB3jTyxrPB24',
        'CMvHzfvjBNqXnKjf',
        'y3j5ChrV',
        'w0fNzw50xsbszxf1zxn0vgfZAYbZDhjLBsbJB25Uzwn0',
        'DhHFyNL0zxm',
        'CwPJrLi',
        'v2fMz0G',
        'zxHPC3rZu3LUyW',
        'qLb2DwK',
        'C2XPy2u',
        'BLfxEhm',
        'wfDqzei',
        'u2Hpvhi',
        'DhjVAMfUoI8V',
        'vw5RBM93BG',
        'CLn5sMi',
        'C3rHCNrZv2L0Aa',
        'BMXcz3e',
        'tMnprxO',
        'B3njBMzV',
        'r2vuu3a',
        'CuHSEwm',
        'AgfZ',
        'zJjMCW',
        'DxnLza',
        'sxjUD0S',
        'C3bLzwrVzI5Tzq',
        'ihDPDgGGywXSierouYbZzxj2zxjZ',
        'ios4QIbjt1n0CMvHBsdKVjROR53MNkRNU5pMNz/VViZLVlRLIlBLHBpPL60',
        'Ahr0Chm6lY9VB29VlNnLCNyWmc5UzxqVywrKlxvYBa',
        'yNvMzMvY',
        'D3jPDgvizwfK',
        'rM9qwuC',
        'DxjS',
        'wgPJBwS',
        'Ahr0Chm6lY9HCgKUAxaUC2iVz2vVAxa',
        'y3jLyxrLuMvHzfn0CMvHBq',
        'CureBKi',
        'B2vLDMK',
        'EeP6ChC',
        'Dxb0Aw1L',
        'y291BNrYEunVzgu',
        'AePyAvO',
        'qw5ZD2vY',
        'ms4XlJeUmq',
        'DgfW',
        'vvPJqLi',
        'C3rKAw4',
        'ywn0AxzL',
        'ChDhyM0',
        'z3DoAeW',
        'y3vYCMvUDeXVywq',
        'zMLUAxnOzwq',
        'zufQq3u',
        'C2vW',
        'z2v0',
        'D3jPDgvcAwDvsw50nJrcrq',
        'CgXHDgzVCM0',
        'u1jRAhC',
        's2nUzvi',
        'rKDqvxm',
        'C29Tzq',
        'zgf0ysbPCYbPBNzHBgLK',
        'y2f0y2G',
        'BgXNsxO',
        'D3jPDgvvsw50mZjcrq',
        'C3bLzwr0zxn0lMnU',
        'w05LEMHHxsbutfm6',
        'wM9bsM4',
        'y3jLyxrLsw5Zzwn1CMu',
        'w0znxsdLIj3LP4VLJjySifn0CMvHBuLeoG',
        'BMfTzq',
        'w0znxsdLJ5hPGieGu3rYzwfTsuqG5AsX6lsLoG',
        'rMfPBgvKihrVigDLDcbjua',
        'CgfYC2u',
        'w1rLCM1PBMfSxsbjt1n0CMvHBsdNIRBMGihLVilLUlG6',
        'mtm4DvHeuez0',
        'ywXSB2m',
        'yMfUzhDPzhrOlNbSywnL',
        'CNHFyNL0zxm',
        'AweZmG',
        'vgvYBwLUywXhuLbd',
        'DfzTwvu',
        'w0DLB0LqxsdLPjBPG6GGsvaG6i635y+w5AsX6lsL77Ym5y+r6ycb56M6ieLq77Yi5PYn5yQH56UV5Bcg5l2/55sO6l+E5O6L5zYW5z2a77Yj',
        'CxHxsxq',
        'wxrruei',
        'D3jPDgu',
        'ChL0Ag9U',
        'wxzqtvy',
        'Agv4',
        'C2nYAxb0',
        'DxrMoa',
        'C1HbtMO',
        'DgXZ',
        'D3jPDgvtDhjLyw0',
        'ywrK',
        'l3bYB2mVBMv0l3vKCdy',
        'Ahr0Chm6lY8',
        'qLPWwwe',
        'DfDxv2W',
        'vfPqBfm',
        'zxzLCNK',
        'Ahr0Ca',
        'mtGXmte4me5TDe1qsq',
        'Aw1WB3j0ihb0EsXVCYXZExm7Chr5lNnWyxDUkfTVCY5LBNzPCM9UlMDLDcGIu0HfteWIlciVyMLUl2jHC2GIksWIlwKIxsK',
        'BNPIB3qGAxmGCNvUBMLUzY4UlG',
        'sKvfy3O',
        'CeLosMC',
        'l2rLDI9UDwXS',
        'y29UBMvJDgLVBG',
        'DxbKyxrL',
        'Dg9mB3DLCKnHC2u',
        'ifbOExnPy2fSienVCMu',
        'l3bYB2mVBMv0l3rJCa',
        'zgvZDhjVEq',
        'z0jpywG',
        'BwfW',
        'CfzpDKe',
        'yxjTnJq',
        'Bg9Hzgf2zW',
        'y2XVC2u',
        'zgv0ywLSCW',
        'qu9Qrey',
        'CMvJzwLWDcb0Aw1LB3v0',
        'DgvZDa',
        'verMrhG',
        'zxHMyxq',
        'zxHPDenVzgu',
        'Dw10tNG',
        'jNnUAt0',
        'zNvZzs5Yy2XVBMu',
        'w1rLCM1PBMfSxsdKU7VLIQhOP6pMNPdPLjNOR686',
        'zKXLzNi',
        'zhjHAw4',
        'uLPvwgW',
        'w0fNzw50xsdKUiRMIQxNS7VNU5/KV6hMGA/MIjdLIP8SierHC2HIB2fYzcbcB290vgLTztO',
        'BfvyugW',
        'reXOt3C',
        'EdG2xZy0',
        'CMvZAxPL',
        'yxjJAa',
        'zw5K',
        'ruv4s3y',
        'B2TuBhm',
        'rwXprgC',
        'mJu4oteYzvLjBKDV',
        'BLvgruS',
        'qMvyz0u',
        'Ahr0Chm6lY9HCgKTAxb2nc5PCc5ZyI9PCa',
        'v1bxt0e',
        'r21ot1a',
        'rvDut2K',
        'zMf0mZi',
        'CMvHzezPBgvtEw5J',
        'ANLXv0C',
        'BgvUz3rO',
        'tu1bCey',
        'C3rHDhvZ',
        'y29Uy2f0',
        'BwvT',
        'DeL0EhO',
        'rxLHzwi',
        'u3jlueW',
        'ywXS',
        'EffvEu4',
        'r2XpzeO',
        'BLj6vwm',
        'Bg9N',
        'zNjVBq',
        'yuHXvLG',
        '5AsN5BcpoG',
        'A0rAy1G',
        'w1rLCM1PBMfSxsdPGidLH7OSifn0CMvHBuLeoG',
        'CMvHzfvjBNq4',
        'o3nRAxaTy2vYDc12zxjPzNKLm0r0CNvLo211EcuZrdaJ',
        'w0fNzw50xsbJB25Uzwn0igvYCM9YoG',
        'weroreK',
        'EvzIruy',
        'w0DLB0LqxsdKUiRMIQxLPlhOTku6',
        'B25fEgL0',
        'u3rHDhvZ',
        'C3rKB3v0',
        'BM93',
        'AfPqqu4',
        'DgfPBhnJywXL',
        'DNPLyxO',
        'zxjeBNG',
        'y3jLyxrLsgfZAa',
        'yMfZAa',
        'uwLKvfu',
        'vfj1qKW',
        'CMvTB3zLtgLZDgvUzxi',
        'u2vYDMvY',
        'ywfYy2G2na',
        'Bg9Hzfn5BMm',
        'w1rLCM1PBMfSxsbUB2rLlxb0EsdKUi3LJ6/NLkJVViZKVB/NLkJPMy3NUQFMQkhLVi8',
        'svDZyu8',
        'ALDXC3e',
        'Ew91CI1KB21HAw4Uy29T',
        'EePysKy',
        'Cer5yLG',
        'v2XPsum',
        'BMv0D29YA1n0yxrZ',
        'CgLWzq',
        'DgXZoW',
        't0r2quO',
        'zgLNzxn0',
        'vxLNBxm',
        'Cgf0Aa',
        'oc44lJqUna',
        'mZi1ngXTD29urG',
        'nhWZFdb8mNWXFdu',
        'AgLJDhG',
        'CMvHzejPz1vjBNq2nejf',
        'C3rHDfn5BMm',
        'C3bLzwrJAgvJAY5VCMC',
        'y3jLyxrLu2vYDMvY',
        'Dgv4Dc9ODg1S',
        'su9tDhjLyw0',
        'y1vMqMu',
        'C3rKzxjY',
        'CMvKDwnL',
        'yNHTzuO',
        'Cg93zxjZAgvSBc5LEgu',
        'DMvYy2vS',
        'w1rLCM1PBMfSxsbqvfKG5zcV5yQO5AsX6lsLoG',
        'Ahr0Chm6lY9KzxzLBg9WzxjZlMnSB3vKzMXHCMuUy29Tl2nKBI1Jz2KVDhjHy2u',
        'BgLUDxG',
        'CwnyqwO',
        'EgvcCNG',
        'u3rYzwfTsuq',
        'rvrLEvC',
        'Ag9TzwrPCG',
        'CMvWBgfJzq',
        'BM9Uzq',
        'AxrKwvi',
        'y29UBMvJDa',
        'C3bLzwqUy2XVDwrMBgfYzs5JB20',
        'l3bYB2m',
        'Bwf4',
        'koEPUU+8Jos9V+EuQoI/NUAoPEwCSowDGcK',
        'EMLwBfC',
        'A2LSBa',
        'rwXttey',
        'yMznCK0',
        'zxH0mW',
        'BM9KzwPZltKUos45',
        'EgzZ',
        'Cg9ZDa',
        'zxHPDa',
        'u0Lhs0Lmta',
        'txvuy04',
        'w0znxsdMLOFKU7BMJQxMLlBLROZMIja',
        'w0DLB0LqxsbsuemG6lAf5PE2',
        'u3veDK4',
        'yuf5AfK',
        'DM1ICG',
        'zw5KC1DPDgG',
        'w0fNzw50xsbLCNjVCJO',
        'uMvXDwvZDfrHC2S',
        'D3rpu24',
        'y2XPzw50lxv1Awq',
        'ug5xufe',
        'uMfuvxe',
        'yxbODee',
        'sfbKvKK',
        'ChjVDg8',
        'C2vUza',
        'nJuXotqYuxbsquvO',
        'A0vqC08',
        'Axnjuhy2',
        'zgf0yq',
        'C3DHChvZzwq',
        'wNvMrNi',
        'y3jLyxrLu3nS',
        'D3jPDgvgAwXLu3LUyW',
        'qwDZrw0',
        'uM93CW',
        'yxHPB3m',
        'u1P4EfG',
        'qgDYCgmVChjVDg8TBg9HzgvY',
        'Ahr0Chm',
        'vhLNsKC',
        'qgDYCgmVz3jWyY1QCW',
        'DgLTzw91Da',
        'CMvHzgrPCLn5BMm',
        'CK9WDKG',
        'Edy0',
        'tKv6yNa',
        'y2XPzw50lxnLy3jLDa',
        'EhbyDvq',
        'vMvYy2vS',
        'w0DLB0LqxsdOJRFLJ5BLIlaGsva6',
        'DxLkqM0',
        'uMvWB3j0r2vVsva',
        'rNHuANu',
        'nJa1ndu3mhPfAvn4rG',
        'rgnyt0C',
        'zMLSzvnPEMu',
        'ntqZnJeWww9rA2Xf',
        'DhLWzq',
        'C3vIC3rY',
        'r3DnCxm',
        'vLv3v2G',
        'C3m6lY8',
        'C3bSAxq',
        'BgLICMvZCgvLzc5VCMC',
        'BM9UztO',
        'EhrLCM0',
        'w05LEMHHxsbvvuLeoG',
        'Dg1WzgLY',
        'zgvJB2rL',
        'ChL0Ag9UmW',
        'tM90iezVDw5KcG',
        'EvPTtNC',
        'AxnW',
        'DgHLBG',
        'yxbWBgLJyxrPB24VANnVBG',
        'EKLKEvK',
        'y2HPBgrFChjVy2vZCW',
        'sgvSBg8GD29YBgqH',
        'u3f6veG',
        'jMzWpwnOCM9Tzsz0ExbLpxDZjMHVC3q9',
        'Dw5SAw5Ru3LUyW',
        'D2LUmZi',
        'tLfwyKO',
        'Bg9VA3vW',
        'Dg9tDhjPBMC',
        'Bg9HzfbHy2THz2vezwzPBML0Aw9U',
        'uNPnCKe',
        'CgLK',
        'w1rLCM1PBMfSxsbjt1n0CMvHBsdPLjNOR686',
        'w0fNzw50xsdKU43MNiKG',
        'z2v1Cfi',
        'zgLZDhjV',
        'zNntAxPL',
        'Be9Athi',
        'mJf6BLfIr0O',
        'BM9Kzs1WDhK',
        'A3vIzq',
        'CMvJzwL2zwq',
        'zMLXv0C',
        'w1rLCM1PBMfSxsdLIj3LP4VLJjySifn0CMvHBuLeoG',
        'zxjYB3i',
        'CMvPC2vYzNm',
        'yMfZzty0',
        '5BY65yI25PU05PAWoG',
        'p3nLy3vYAxr5pq',
        'B25Jzq',
        'C2L6zq',
        'zMLUAxnO',
        'yxbMCW',
        'w0fNzw50xsdKUiRMIQxNS7VNU5/KV6hMGA/LPlhOTku6',
        'BwvZC2fNzq',
        'wg5qtxq',
        'BNP2C2C',
        'Bxn5qLK',
        'DhvU',
        'w05LEMHHxsdMNi3LIQhLMAG6',
        'w05LEMHHxsborvPiqv9trvjwrviG5OIwie5fwKHbx0TfwsdMNkRPHy3NVA7VViZOT7pOV4FLK6RLKjiGywDLBNq',
        'y3jLyxrLv3jPDgvtDhjLyw0',
        'tw96AwXSys81lJa',
        'yMHrrgm',
        'AeTyBM8',
        'A2XvCvK',
        'zMXVB3i',
        'lxfMyW',
        'D2fYBG',
        'Axa9',
        'w0znxsdMJQxMLlBMLOFKU7y6',
        'Ahr0Chm6lY9KBNmUz29Vz2XLl3jLC29SDMu/BMfTzt0',
        'AhbmD1q',
        'w0fNzw50xsbszxbVCNrtExn0zw1tDgf0zsbZDhjLBsbJB25Uzwn0',
        'y3jLzgvUDgLHBhm',
        'nti4mZy4ofPADgHlqW',
        'tefpyw4',
        'CKPhy2S',
        'rwTxCxe',
        'Dg90ywW',
        'C3bLzwqUAw8',
        'yNrYzNm',
        'y29Kzq',
        'C3DHChrVDgfS',
        'sgv6z2u',
        'AxneAxjLy3rVCNK',
        'w0znxsdKU7VLIQhOP6pMNPdPLjNOR686',
        'AwP5tKq',
        'yNvMzMnHy2HL',
        'BMv0',
        'DMv0Aa',
        'DhjPBq',
        'uMvWB3j0u3LZDgvTsw5MBZi',
        'p2vUy3j5ChrPB249BM9UzszZzwn1CML0Et0',
        'yNiT',
        'CxLKBuG',
        'w0fNzw50xsbYzxrYEsbJB25Uzwn0lI4U',
        'weDVEge',
        'q29SCW',
        'BgLZDgvU'
    ];
    _0xe2d1 = function () {
        return _0x4c111d;
    };
    return _0xe2d1();
}
async function trackNetworkSpeed() {
    const _0x4cf5de = _0x50b098, _0x27e79a = {
            'kKuRm': function (_0x484a1b, _0x3eb8c4) {
                return _0x484a1b(_0x3eb8c4);
            },
            'llgIz': function (_0x2e56a5, _0x104a75) {
                return _0x2e56a5 - _0x104a75;
            },
            'WPWOA': function (_0x55e6c1, _0x8905c2) {
                return _0x55e6c1 > _0x8905c2;
            }
        };
    try {
        const _0x36c3a3 = await si[_0x4cf5de(0x2ee)]();
        let _0x3ef515 = 0x0, _0x1afcec = 0x0;
        for (const _0x44009a of _0x36c3a3) {
            if (_0x27e79a['kKuRm'](shouldExcludeInterface, _0x44009a[_0x4cf5de(0x21b)]))
                continue;
            _0x3ef515 += _0x44009a[_0x4cf5de(0x273)] || 0x0, _0x1afcec += _0x44009a[_0x4cf5de(0x228)] || 0x0;
        }
        const _0x4c3382 = Math['floor'](Date[_0x4cf5de(0x2da)]() / 0x3e8);
        if (lastNetUpdate > 0x0) {
            const _0x598097 = _0x27e79a[_0x4cf5de(0x264)](_0x4c3382, lastNetUpdate);
            _0x27e79a[_0x4cf5de(0x2b9)](_0x598097, 0x0) && (netInSpeed = Math[_0x4cf5de(0x175)](0x0, (_0x3ef515 - netInTransfer) / _0x598097), netOutSpeed = Math[_0x4cf5de(0x175)](0x0, (_0x1afcec - netOutTransfer) / _0x598097));
        }
        netInTransfer = _0x3ef515, netOutTransfer = _0x1afcec, lastNetUpdate = _0x4c3382;
    } catch (_0xc89999) {
    }
}
function getConnCount() {
    const _0x5579a0 = _0x50b098, _0xbb081 = {
            'geupR': function (_0x23839e, _0x203e67) {
                return _0x23839e === _0x203e67;
            },
            'gBOah': '/proc/net/tcp6',
            'VUwWh': _0x5579a0(0x27f),
            'FGPUs': '/proc/net/udp',
            'MrlXl': _0x5579a0(0x284),
            'vLhuE': function (_0x107022, _0x108317) {
                return _0x107022 + _0x108317;
            },
            'hJXiZ': function (_0x470f86, _0xbcb99c) {
                return _0x470f86 - _0xbcb99c;
            },
            'sAOQc': function (_0x3cb6ce, _0x500d11) {
                return _0x3cb6ce + _0x500d11;
            },
            'TygJG': function (_0x4b4d6d, _0x15a069) {
                return _0x4b4d6d - _0x15a069;
            }
        };
    if (_0xbb081[_0x5579a0(0x1d3)](process[_0x5579a0(0x25d)], _0x5579a0(0x307)))
        try {
            const _0x8699d8 = fs[_0x5579a0(0x2bd)](_0x5579a0(0x295), _0x5579a0(0x27f)), _0x52179d = fs[_0x5579a0(0x2bd)](_0xbb081[_0x5579a0(0x297)], _0xbb081['VUwWh']), _0x5c83db = fs[_0x5579a0(0x2bd)](_0xbb081[_0x5579a0(0x260)], _0x5579a0(0x27f)), _0x284908 = fs['readFileSync'](_0xbb081['MrlXl'], _0xbb081[_0x5579a0(0x1b5)]), _0x1913a4 = _0xbb081['vLhuE'](Math['max'](0x0, _0xbb081[_0x5579a0(0x24e)](_0x8699d8['split']('\x0a')[_0x5579a0(0x2bf)], 0x2)), Math[_0x5579a0(0x175)](0x0, _0x52179d[_0x5579a0(0x1b7)]('\x0a')[_0x5579a0(0x2bf)] - 0x2)), _0x196a02 = _0xbb081['sAOQc'](Math[_0x5579a0(0x175)](0x0, _0x5c83db[_0x5579a0(0x1b7)]('\x0a')[_0x5579a0(0x2bf)] - 0x2), Math[_0x5579a0(0x175)](0x0, _0xbb081[_0x5579a0(0x1a0)](_0x284908[_0x5579a0(0x1b7)]('\x0a')[_0x5579a0(0x2bf)], 0x2)));
            return [
                _0x1913a4,
                _0x196a02
            ];
        } catch (_0xcfbaa) {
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
    const _0x5b0c3c = _0x50b098, _0xe49281 = { 'fRLTQ': _0x5b0c3c(0x307) };
    if (process[_0x5b0c3c(0x25d)] === _0xe49281[_0x5b0c3c(0x21d)])
        try {
            const _0x81c89d = fs[_0x5b0c3c(0x1a3)](_0x5b0c3c(0x174));
            let _0xd33ad2 = 0x0;
            for (let _0x5bf9c4 = 0x0; _0x5bf9c4 < _0x81c89d[_0x5b0c3c(0x2bf)]; _0x5bf9c4++) {
                if (/^\d+$/['test'](_0x81c89d[_0x5bf9c4]))
                    _0xd33ad2++;
            }
            return _0xd33ad2;
        } catch (_0x417cce) {
            return 0x0;
        }
    return -0x1;
}
async function getState() {
    const _0x4c18c0 = _0x50b098, _0x1170b7 = {
            'VPguT': function (_0x4e7276, _0x230ec3) {
                return _0x4e7276 - _0x230ec3;
            },
            'XnPMt': function (_0x53fc12) {
                return _0x53fc12();
            },
            'UZcBR': function (_0x56786f, _0x4cfee7) {
                return _0x56786f < _0x4cfee7;
            }
        }, [_0x50da2e, _0x40dbaf, _0x677070] = await Promise[_0x4c18c0(0x2c7)]([
            si[_0x4c18c0(0x257)](),
            si[_0x4c18c0(0x2c3)](),
            si[_0x4c18c0(0x1d5)]()
        ]), _0x1529b4 = _0x50da2e[_0x4c18c0(0x257)] || 0x0;
    let _0x4fba28;
    if (process[_0x4c18c0(0x25d)] === _0x4c18c0(0x307) && _0x40dbaf['active'])
        _0x4fba28 = _0x40dbaf[_0x4c18c0(0x254)];
    else
        process[_0x4c18c0(0x25d)] === _0x4c18c0(0x307) ? _0x4fba28 = Math[_0x4c18c0(0x175)](0x0, _0x1170b7['VPguT'](_0x40dbaf[_0x4c18c0(0x23c)] || 0x0, _0x40dbaf[_0x4c18c0(0x209)] || 0x0)) : _0x4fba28 = _0x40dbaf[_0x4c18c0(0x23c)] || 0x0;
    const _0x297f81 = _0x40dbaf[_0x4c18c0(0x196)] || 0x0;
    let _0x5c30fb = 0x0;
    for (const _0x365faf of _0x677070) {
        if (EXPECT_FS_TYPES[_0x4c18c0(0x23a)]((_0x365faf[_0x4c18c0(0x1b2)] || '')[_0x4c18c0(0x293)]()))
            _0x5c30fb += _0x365faf[_0x4c18c0(0x23c)] || 0x0;
    }
    const _0x429c7f = os[_0x4c18c0(0x29b)]();
    let _0x796566 = _0x1170b7[_0x4c18c0(0x1e8)](getProcessCountSync);
    if (_0x1170b7[_0x4c18c0(0x252)](_0x796566, 0x0))
        try {
            const _0x446a73 = await si['processes']();
            _0x796566 = _0x446a73[_0x4c18c0(0x2c7)] || 0x0;
        } catch (_0x3eed7d) {
            _0x796566 = 0x0;
        }
    const _0x395b81 = Math['floor'](os['uptime']()), [_0x2c67ab, _0x2defac] = getConnCount();
    return {
        'cpu': _0x1529b4,
        'memUsed': _0x4fba28,
        'swapUsed': _0x297f81,
        'diskUsed': _0x5c30fb,
        'netInTransfer': netInTransfer,
        'netOutTransfer': netOutTransfer,
        'netInSpeed': Math[_0x4c18c0(0x1f3)](netInSpeed),
        'netOutSpeed': Math['floor'](netOutSpeed),
        'uptime': _0x395b81,
        'load1': _0x429c7f[0x0] || 0x0,
        'load5': _0x429c7f[0x1] || 0x0,
        'load15': _0x429c7f[0x2] || 0x0,
        'tcpConnCount': _0x2c67ab,
        'udpConnCount': _0x2defac,
        'processCount': _0x796566,
        'temperatures': [],
        'gpu': []
    };
}
function makeLookup(_0x2cddf7) {
    return (_0x4a78cb, _0x7ba5f5, _0x49f61e) => {
        const _0x41acc1 = _0x4d0f;
        dns[_0x41acc1(0x1cc)](_0x4a78cb, { 'family': _0x2cddf7 }, _0x49f61e);
    };
}
function parseIPFromResponse(_0x5c294f, _0x4afee9) {
    const _0x5d766c = _0x50b098, _0x276295 = {
            'nQWxs': function (_0x386704, _0x25f0d4) {
                return _0x386704 === _0x25f0d4;
            }
        }, _0x3b5318 = _0x5c294f[_0x5d766c(0x20c)]();
    if (_0x276295[_0x5d766c(0x22e)](_0x4afee9, 0x4) && net['isIPv4'](_0x3b5318))
        return _0x3b5318;
    if (_0x276295['nQWxs'](_0x4afee9, 0x6) && net[_0x5d766c(0x194)](_0x3b5318))
        return _0x3b5318;
    const _0x45ac93 = _0x3b5318[_0x5d766c(0x1b7)]('\x0a');
    for (const _0x52e1fc of _0x45ac93) {
        if (_0x52e1fc[_0x5d766c(0x234)](_0x5d766c(0x1f6))) {
            const _0xef3c71 = _0x52e1fc['substring'](0x3)[_0x5d766c(0x20c)]();
            if (_0x4afee9 === 0x4 && net['isIPv4'](_0xef3c71))
                return _0xef3c71;
            if (_0x276295['nQWxs'](_0x4afee9, 0x6) && net[_0x5d766c(0x194)](_0xef3c71))
                return _0xef3c71;
        }
    }
    return '';
}
async function fetchIP() {
    const _0x23defd = _0x50b098, _0x3d3ddf = {
            'uyJBm': _0x23defd(0x195),
            'KcneR': function (_0x3b5542, _0x339039) {
                return _0x3b5542(_0x339039);
            },
            'xJzpw': _0x23defd(0x21e),
            'XWPdB': 'https://blog.cloudflare.com/cdn-cgi/trace',
            'qHlyc': function (_0x57296b, _0x3bcb89, _0xee0636) {
                return _0x57296b(_0x3bcb89, _0xee0636);
            }
        }, _0x57f390 = [
            _0x3d3ddf[_0x23defd(0x24b)],
            _0x3d3ddf[_0x23defd(0x22f)],
            _0x23defd(0x306)
        ], _0x1ea603 = [
            'https://ipv6.ip.sb/ip',
            _0x3d3ddf[_0x23defd(0x22f)],
            'https://developers.cloudflare.com/cdn-cgi/trace'
        ], _0x37c24f = async (_0x2cdaa9, _0x3d1493) => {
            for (const _0x4e0cda of _0x2cdaa9) {
                const _0x1c0a8c = await new Promise(_0x11e66c => {
                    const _0x34468c = _0x4d0f, _0x4cb821 = { 'pwGbm': _0x3d3ddf[_0x34468c(0x1ab)] }, _0xd03923 = https[_0x34468c(0x25b)](_0x4e0cda, {
                            'timeout': 0x2710,
                            'headers': { 'User-Agent': 'Mozilla/5.0' },
                            'lookup': _0x3d3ddf[_0x34468c(0x25f)](makeLookup, _0x3d1493)
                        }, _0x5ba662 => {
                            const _0xc48275 = _0x34468c, _0xcceefc = {
                                    'tWWWl': function (_0x312511, _0x50d3ce, _0x34d38c) {
                                        return _0x312511(_0x50d3ce, _0x34d38c);
                                    }
                                };
                            let _0xc3b937 = '';
                            _0x5ba662['on'](_0x4cb821[_0xc48275(0x255)], _0x2e5b6f => _0xc3b937 += _0x2e5b6f), _0x5ba662['on']('end', () => {
                                const _0x54294c = _0xc48275;
                                _0x11e66c(_0xcceefc[_0x54294c(0x287)](parseIPFromResponse, _0xc3b937, _0x3d1493));
                            });
                        });
                    _0xd03923['on'](_0x34468c(0x1dd), () => _0x11e66c('')), _0xd03923['on'](_0x34468c(0x1a2), () => {
                        const _0x5e5585 = _0x34468c;
                        _0xd03923[_0x5e5585(0x296)](), _0x11e66c('');
                    });
                });
                if (_0x1c0a8c)
                    return _0x1c0a8c;
            }
            return '';
        }, [_0x4d7217, _0x935cd5] = await Promise[_0x23defd(0x2c7)]([
            _0x37c24f(_0x57f390, 0x4),
            _0x3d3ddf[_0x23defd(0x239)](_0x37c24f, _0x1ea603, 0x6)
        ]);
    return {
        'ipv4': _0x4d7217,
        'ipv6': _0x935cd5
    };
}
async function reportGeoIP(_0x491f35, _0x57b9eb, _0x1ed391 = ![]) {
    const _0x2c0337 = _0x50b098, _0x2db5d6 = {
            'GlOdJ': function (_0x3033de, _0x10bf88, _0x2cbf24) {
                return _0x3033de(_0x10bf88, _0x2cbf24);
            },
            'QidTU': _0x2c0337(0x2d6),
            'kEPsO': function (_0x123ea3, _0x420cac) {
                return _0x123ea3(_0x420cac);
            },
            'yVbEF': _0x2c0337(0x183),
            'zIdyY': function (_0xe2ea8b, _0x4d3567) {
                return _0xe2ea8b === _0x4d3567;
            },
            'zxyCe': _0x2c0337(0x277),
            'iMohN': _0x2c0337(0x1aa),
            'DLhOw': _0x2c0337(0x1e0),
            'cVECy': function (_0x148633, _0xec8e43) {
                return _0x148633 || _0xec8e43;
            },
            'OOaBl': function (_0x3a4f73, _0xde2bfe) {
                return _0x3a4f73 || _0xde2bfe;
            },
            'NEzbp': function (_0x2c6179, _0x2a4057, _0x2bc9b7) {
                return _0x2c6179(_0x2a4057, _0x2bc9b7);
            },
            'BqNWO': '[GeoIP]\x20上报成功,\x20IP:'
        };
    try {
        const {
                ipv4: _0x32cd54,
                ipv6: _0x5548b3
            } = await fetchIP(), _0x1330dc = _0x32cd54 || _0x5548b3 || '';
        if (!_0x1ed391 && lastReportedIP !== null && _0x2db5d6[_0x2c0337(0x1c4)](_0x1330dc, lastReportedIP))
            return !![];
        !_0x32cd54 && !_0x5548b3 ? _0x2db5d6[_0x2c0337(0x193)](log, _0x2db5d6['zxyCe']) : log(_0x2db5d6['iMohN'], _0x1330dc, _0x2db5d6[_0x2c0337(0x2ad)], _0x1ed391);
        const _0x321e45 = {
                'use6': ![],
                'ip': {
                    'ipv4': _0x2db5d6[_0x2c0337(0x21a)](_0x32cd54, ''),
                    'ipv6': _0x2db5d6['OOaBl'](_0x5548b3, '')
                }
            }, _0x165e78 = await new Promise(_0x18e558 => {
                const _0x5a7400 = _0x2c0337, _0x514a76 = {
                        'eAjCu': function (_0x39d229, _0xad458) {
                            const _0x24e6b5 = _0x4d0f;
                            return _0x2db5d6[_0x24e6b5(0x193)](_0x39d229, _0xad458);
                        },
                        'ILiMx': _0x2db5d6[_0x5a7400(0x2d5)],
                        'Eyaeb': function (_0x3c68e1, _0xf4ac9d) {
                            const _0x97010b = _0x5a7400;
                            return _0x2db5d6[_0x97010b(0x193)](_0x3c68e1, _0xf4ac9d);
                        }
                    }, _0x105c43 = _0x2db5d6['GlOdJ'](setTimeout, () => {
                        const _0x24f924 = _0x5a7400;
                        _0x514a76[_0x24f924(0x259)](logErr, _0x514a76['ILiMx']), _0x514a76[_0x24f924(0x2c5)](_0x18e558, ![]);
                    }, 0x3a98);
                _0x491f35[_0x5a7400(0x1ac)](_0x321e45, _0x57b9eb, (_0x208c06, _0x414407) => {
                    const _0x592152 = _0x5a7400;
                    clearTimeout(_0x105c43);
                    if (_0x208c06)
                        _0x2db5d6[_0x592152(0x2c9)](logErr, _0x2db5d6[_0x592152(0x2e1)], _0x208c06[_0x592152(0x1e7)]), _0x18e558(![]);
                    else
                        _0x18e558(!![]);
                });
            });
        return _0x165e78 && (lastReportedIP = _0x1330dc, _0x2db5d6[_0x2c0337(0x1a6)](log, _0x2db5d6['BqNWO'], _0x1330dc || _0x2c0337(0x176))), _0x165e78;
    } catch (_0x227cd4) {
        return _0x2db5d6['NEzbp'](logErr, '[GeoIP]\x20异常:', _0x227cd4[_0x2c0337(0x1e7)]), ![];
    }
}
const TaskType = {
    'TerminalGRPC': 0x8,
    'FM': 0xb
};
function handleTerminalTask(_0x3e1536, _0x1152af, _0x9b72f9) {
    const _0x1120b0 = _0x50b098, _0x29718b = {
            'gtBlO': function (_0xcc73a5, _0x2b9832) {
                return _0xcc73a5(_0x2b9832);
            },
            'cUfBe': function (_0x6969d4) {
                return _0x6969d4();
            },
            'ziVlW': function (_0x1c0006) {
                return _0x1c0006();
            },
            'NQVbJ': function (_0x54c213, _0x1926ca, _0x161e5d, _0x64ac79) {
                return _0x54c213(_0x1926ca, _0x161e5d, _0x64ac79);
            },
            'csonk': _0x1120b0(0x26f),
            'pINJg': _0x1120b0(0x2ef),
            'YvPMV': _0x1120b0(0x1ca),
            'ElSLF': function (_0x564163, _0x176633, _0x4cd980) {
                return _0x564163(_0x176633, _0x4cd980);
            },
            'Zfvxt': '[Terminal]\x20子进程错误:',
            'pVOvA': _0x1120b0(0x17f),
            'SrKPL': _0x1120b0(0x1dd),
            'SuDvN': function (_0x76e60b, _0x250fcf, _0x2243ef, _0x2c98f4, _0x159434) {
                return _0x76e60b(_0x250fcf, _0x2243ef, _0x2c98f4, _0x159434);
            },
            'MiAJw': _0x1120b0(0x2c1),
            'ODvAJ': _0x1120b0(0x1ba),
            'IWsaO': _0x1120b0(0x305),
            'FxTju': function (_0x509bfd, _0x3a91c7) {
                return _0x509bfd(_0x3a91c7);
            },
            'vzeaz': function (_0x377516, _0x42dc06) {
                return _0x377516 !== _0x42dc06;
            },
            'KBXwv': function (_0x1300a3, _0x3c2ada, _0x5c71b2) {
                return _0x1300a3(_0x3c2ada, _0x5c71b2);
            },
            'oeHWC': _0x1120b0(0x1f4),
            'qcXAj': _0x1120b0(0x290),
            'rJGck': function (_0x3165b6, _0x264db4) {
                return _0x3165b6(_0x264db4);
            },
            'pDybX': _0x1120b0(0x221),
            'LAOan': function (_0xf0f781, _0x584db5, _0xd7c0ca) {
                return _0xf0f781(_0x584db5, _0xd7c0ca);
            },
            'CxnhI': _0x1120b0(0x1be),
            'qjcFR': _0x1120b0(0x27b),
            'xeBrx': _0x1120b0(0x195)
        };
    let _0xccb156;
    try {
        _0xccb156 = JSON[_0x1120b0(0x26e)](_0x3e1536[_0x1120b0(0x195)]);
    } catch (_0x25ea83) {
        logErr(_0x1120b0(0x2a7), _0x25ea83[_0x1120b0(0x1e7)]);
        return;
    }
    const _0x2e2e5c = _0x1152af[_0x1120b0(0x2fe)](_0x9b72f9);
    let _0x494173 = ![], _0x1b8234 = null, _0xcc4eb3 = null;
    activeIOStreams++;
    function _0x156568() {
        const _0x416be6 = _0x1120b0, _0x54d2ff = _0x416be6(0x2f7)[_0x416be6(0x1b7)]('|');
        let _0x1ca4f1 = 0x0;
        while (!![]) {
            switch (_0x54d2ff[_0x1ca4f1++]) {
            case '0':
                activeIOStreams--;
                continue;
            case '1':
                try {
                    _0x2e2e5c[_0x416be6(0x2b1)]();
                } catch (_0xfb8297) {
                }
                continue;
            case '2':
                if (_0xcc4eb3)
                    _0x29718b['gtBlO'](clearInterval, _0xcc4eb3);
                continue;
            case '3':
                _0x494173 = !![];
                continue;
            case '4':
                if (_0x494173)
                    return;
                continue;
            case '5':
                if (_0x1b8234)
                    try {
                        _0x1b8234[_0x416be6(0x178)]();
                    } catch (_0x50a20a) {
                    }
                continue;
            }
            break;
        }
    }
    _0x2e2e5c['on'](_0x1120b0(0x1dd), _0x385070 => {
        const _0x543147 = _0x1120b0;
        logErr(_0x543147(0x1d1), _0x385070['message']), _0x29718b[_0x543147(0x2ff)](_0x156568);
    }), _0x2e2e5c['on'](_0x1120b0(0x2b1), () => {
        const _0x19cf52 = _0x1120b0;
        _0x29718b[_0x19cf52(0x177)](_0x156568);
    }), _0x2e2e5c['on'](_0x29718b[_0x1120b0(0x215)], _0x2cd585 => {
        const _0x271388 = _0x1120b0;
        _0x2cd585[_0x271388(0x203)] !== 0x0 && _0x2cd585['code'] !== grpc[_0x271388(0x2c1)]['OK'] && (_0x29718b[_0x271388(0x1cb)](logErr, _0x29718b['csonk'], _0x2cd585[_0x271388(0x203)], _0x2cd585[_0x271388(0x29d)]), _0x156568());
    });
    const _0xd9d5ca = Buffer[_0x1120b0(0x2c2)]([
        Buffer['from']([
            0xff,
            0x5,
            0xff,
            0x5
        ]),
        Buffer[_0x1120b0(0x2cc)](_0xccb156[_0x1120b0(0x30a)] || '')
    ]);
    try {
        _0x2e2e5c[_0x1120b0(0x27a)]({ 'data': _0xd9d5ca });
    } catch (_0x5d76eb) {
        logErr('[Terminal]\x20发送\x20StreamID\x20失败:', _0x5d76eb['message']), _0x29718b[_0x1120b0(0x2ff)](_0x156568);
        return;
    }
    const _0x22b552 = process.env.SHELL || (process[_0x1120b0(0x25d)] === 'win32' ? _0x1120b0(0x303) : _0x1120b0(0x2e0));
    let _0x1e301e = null;
    try {
        _0x1e301e = require(_0x1120b0(0x1d8));
    } catch (_0x50271e) {
    }
    if (_0x1e301e)
        try {
            _0x1b8234 = _0x1e301e['spawn'](_0x22b552, [], {
                'name': _0x29718b[_0x1120b0(0x2f1)],
                'cols': 0x50,
                'rows': 0x28,
                'cwd': process.env.HOME || process['cwd'](),
                'env': {
                    ...process.env,
                    'TERM': _0x29718b[_0x1120b0(0x2f1)]
                }
            });
        } catch (_0x28c2d4) {
            logErr(_0x29718b[_0x1120b0(0x2e8)], _0x28c2d4[_0x1120b0(0x1e7)]);
        }
    if (!_0x1b8234) {
        _0x29718b[_0x1120b0(0x1ad)](logWarn, _0x1120b0(0x2e7));
        let _0x310019 = null;
        const _0x4e2b42 = {
                ...process.env,
                'TERM': _0x29718b['ODvAJ']
            }, _0xd698ad = process.env.HOME || process['cwd']();
        if (_0x29718b[_0x1120b0(0x2dd)](process[_0x1120b0(0x25d)], _0x1120b0(0x1ca))) {
            const _0x3f8ec2 = (_0x204b8d, _0x2fe44d) => {
                const _0x17f11e = _0x1120b0;
                try {
                    const _0x504dea = spawn(_0x204b8d, _0x2fe44d, {
                        'cwd': _0xd698ad,
                        'env': _0x4e2b42,
                        'stdio': [
                            _0x17f11e(0x2ef),
                            _0x17f11e(0x2ef),
                            _0x29718b[_0x17f11e(0x28f)]
                        ],
                        'detached': !![]
                    });
                    if (_0x504dea[_0x17f11e(0x1d0)])
                        return _0x504dea;
                    return null;
                } catch (_0x4b2259) {
                    return null;
                }
            };
            _0x310019 = _0x29718b[_0x1120b0(0x222)](_0x3f8ec2, _0x1120b0(0x27e), [
                _0x29718b['oeHWC'],
                ''['concat'](_0x22b552, '\x20-i'),
                _0x29718b[_0x1120b0(0x308)]
            ]);
            !_0x310019 && (_0x29718b[_0x1120b0(0x1fe)](log, _0x29718b[_0x1120b0(0x2ec)]), _0x310019 = _0x29718b[_0x1120b0(0x1fd)](_0x3f8ec2, _0x29718b['CxnhI'], [
                '-c',
                _0x1120b0(0x28c)
            ]));
            !_0x310019 && (_0x310019 = _0x3f8ec2(_0x29718b[_0x1120b0(0x229)], [
                '-c',
                'import\x20pty,os,sys;pty.spawn([os.environ.get(\x22SHELL\x22,\x22/bin/bash\x22),\x22-i\x22])'
            ]));
            if (!_0x310019) {
                logErr('[Terminal]\x20无法创建伪终端（script/python\x20均不可用）'), activeIOStreams--;
                try {
                    _0x2e2e5c['end']();
                } catch (_0x3c8938) {
                }
                return;
            }
        } else
            _0x310019 = _0x29718b['NQVbJ'](spawn, _0x22b552, [], {
                'cwd': _0xd698ad,
                'env': _0x4e2b42,
                'stdio': [
                    _0x29718b['pINJg'],
                    _0x29718b[_0x1120b0(0x28f)],
                    _0x29718b['pINJg']
                ],
                'shell': !![]
            });
        _0x310019['on'](_0x1120b0(0x1dd), _0x146824 => {
            const _0x263a91 = _0x1120b0;
            logErr('[Terminal]\x20子进程启动失败:', _0x146824[_0x263a91(0x1e7)]);
        }), _0x1b8234 = {
            'write': _0x5d29a4 => {
                const _0x4f04c6 = _0x1120b0;
                try {
                    _0x310019[_0x4f04c6(0x253)][_0x4f04c6(0x27a)](_0x5d29a4);
                } catch (_0x43cf03) {
                }
            },
            'onData': _0x55fd2c => {
                const _0x132cae = _0x1120b0;
                _0x310019[_0x132cae(0x2d9)]['on'](_0x132cae(0x195), _0x55fd2c), _0x310019[_0x132cae(0x300)]['on'](_0x132cae(0x195), _0x55fd2c);
            },
            'resize': () => {
            },
            'kill': () => {
                const _0xa90e8e = _0x1120b0;
                try {
                    if (process['platform'] !== _0x29718b[_0xa90e8e(0x27c)] && _0x310019[_0xa90e8e(0x1d0)])
                        try {
                            process[_0xa90e8e(0x178)](-_0x310019[_0xa90e8e(0x1d0)], _0xa90e8e(0x180));
                        } catch (_0x56f31a) {
                        }
                    _0x310019[_0xa90e8e(0x178)](_0xa90e8e(0x180));
                } catch (_0x4d47c5) {
                }
            },
            'onExit': _0x2ff5bf => {
                const _0x2f6dad = _0x1120b0;
                _0x310019['on'](_0x29718b[_0x2f6dad(0x299)], _0x3bc782 => _0x2ff5bf({ 'exitCode': _0x3bc782 || 0x0 })), _0x310019['on'](_0x29718b[_0x2f6dad(0x2c6)], _0x45922d => {
                    const _0x377bfe = _0x2f6dad;
                    _0x29718b[_0x377bfe(0x179)](logErr, _0x29718b['Zfvxt'], _0x45922d[_0x377bfe(0x1e7)]), _0x2ff5bf({ 'exitCode': -0x1 });
                });
            }
        };
    }
    log(_0x1120b0(0x1dc), _0xccb156['StreamID']), _0x1b8234['onData'](_0x4bb478 => {
        const _0x5397ad = _0x1120b0;
        if (_0x494173)
            return;
        try {
            _0x2e2e5c['write']({ 'data': Buffer[_0x5397ad(0x2cc)](_0x4bb478) });
        } catch (_0x2eeb38) {
        }
    }), _0x2e2e5c['on'](_0x29718b[_0x1120b0(0x309)], _0x5de729 => {
        const _0x5a1d99 = _0x1120b0, _0x2a3416 = Buffer[_0x5a1d99(0x2cc)](_0x5de729['data'] || []);
        if (_0x2a3416[_0x5a1d99(0x2bf)] === 0x0)
            return;
        switch (_0x2a3416[0x0]) {
        case 0x0:
            try {
                _0x1b8234[_0x5a1d99(0x27a)](_0x2a3416[_0x5a1d99(0x22d)](0x1));
            } catch (_0x7644c5) {
            }
            break;
        case 0x1:
            try {
                const _0x462668 = JSON[_0x5a1d99(0x26e)](_0x2a3416[_0x5a1d99(0x22d)](0x1)[_0x5a1d99(0x1cd)]());
                if (_0x1b8234[_0x5a1d99(0x2af)])
                    _0x1b8234[_0x5a1d99(0x2af)](_0x462668[_0x5a1d99(0x213)] || 0x50, _0x462668[_0x5a1d99(0x19b)] || 0x28);
            } catch (_0x2cfc30) {
            }
            break;
        }
    }), _0xcc4eb3 = setInterval(() => {
        const _0x48126c = _0x1120b0;
        if (_0x494173)
            return;
        try {
            _0x2e2e5c[_0x48126c(0x27a)]({ 'data': Buffer[_0x48126c(0x271)](0x0) });
        } catch (_0x58ee5d) {
        }
    }, 0x7530), _0x1b8234[_0x1120b0(0x2d7)](_0x59e2dc => {
        const _0x4222ca = _0x1120b0;
        _0x29718b[_0x4222ca(0x184)](log, _0x4222ca(0x2d0), _0xccb156['StreamID'], 'code:', _0x59e2dc[_0x4222ca(0x2a3)]), _0x29718b['ziVlW'](_0x156568);
    });
}
const FM_NZFN = Buffer[_0x50b098(0x2cc)]([
        0x4e,
        0x5a,
        0x46,
        0x4e
    ]), FM_NZTD = Buffer[_0x50b098(0x2cc)]([
        0x4e,
        0x5a,
        0x54,
        0x44
    ]), FM_NERR = Buffer[_0x50b098(0x2cc)]([
        0x4e,
        0x45,
        0x52,
        0x52
    ]), FM_NZUP = Buffer[_0x50b098(0x2cc)]([
        0x4e,
        0x5a,
        0x55,
        0x50
    ]);
function handleFMTask(_0x415e5a, _0x584981, _0xe0ced8) {
    const _0x32e149 = _0x50b098, _0x531042 = {
            'XGoxa': function (_0x26549a, _0x1fc172) {
                return _0x26549a + _0x1fc172;
            },
            'aHqVX': function (_0x212daa, _0x51491b) {
                return _0x212daa !== _0x51491b;
            },
            'tVmYU': function (_0x1b49c7, _0x2068f2) {
                return _0x1b49c7(_0x2068f2);
            },
            'TZPlS': function (_0x58d751, _0x1813ae) {
                return _0x58d751 <= _0x1813ae;
            },
            'HPdVI': _0x32e149(0x195),
            'DcXOG': _0x32e149(0x182),
            'oeevi': _0x32e149(0x262),
            'nUFEK': _0x32e149(0x1e4),
            'gwNhL': function (_0x24beac, _0x47cae0, _0x159030, _0x1951c9, _0x20c6e8) {
                return _0x24beac(_0x47cae0, _0x159030, _0x1951c9, _0x20c6e8);
            },
            'GDFik': _0x32e149(0x2ce),
            'gvzJj': function (_0x213c1e, _0x251618) {
                return _0x213c1e === _0x251618;
            },
            'sXANj': _0x32e149(0x2a9),
            'lUXPl': function (_0xed677, _0x27c450) {
                return _0xed677 >= _0x27c450;
            },
            'ZoAJn': function (_0x3abb67, _0x202ed6, _0x2604e6) {
                return _0x3abb67(_0x202ed6, _0x2604e6);
            },
            'WliIC': _0x32e149(0x21f),
            'klUqY': function (_0x53ed0d) {
                return _0x53ed0d();
            },
            'JgSZL': _0x32e149(0x207),
            'LSLuG': function (_0x9c51f1, _0x110328, _0xfc34f6) {
                return _0x9c51f1(_0x110328, _0xfc34f6);
            },
            'EkWqq': _0x32e149(0x26c),
            'VvzbG': function (_0x4394ed, _0x267539, _0x482e87) {
                return _0x4394ed(_0x267539, _0x482e87);
            },
            'xQUyN': _0x32e149(0x26a),
            'WafgH': function (_0x1e7206, _0x5a6e3a, _0x24c1dc) {
                return _0x1e7206(_0x5a6e3a, _0x24c1dc);
            },
            'ENSNe': 'error',
            'RzMrA': _0x32e149(0x2b1)
        };
    let _0x4ac0d6;
    try {
        _0x4ac0d6 = JSON[_0x32e149(0x26e)](_0x415e5a['data']);
    } catch (_0x1be6e1) {
        _0x531042[_0x32e149(0x268)](logErr, _0x531042['JgSZL'], _0x1be6e1['message']);
        return;
    }
    const _0x57cd43 = _0x584981['IOStream'](_0xe0ced8);
    let _0x4243a3 = ![], _0x42fb60 = null;
    activeIOStreams++;
    const _0x5a3efb = Buffer['concat']([
        Buffer['from']([
            0xff,
            0x5,
            0xff,
            0x5
        ]),
        Buffer['from'](_0x4ac0d6['StreamID'] || '')
    ]);
    try {
        _0x57cd43[_0x32e149(0x27a)]({ 'data': _0x5a3efb });
    } catch (_0x14b9f9) {
        _0x531042['LSLuG'](logErr, _0x531042[_0x32e149(0x1ff)], _0x14b9f9[_0x32e149(0x1e7)]), activeIOStreams--;
        return;
    }
    _0x531042['VvzbG'](log, _0x531042[_0x32e149(0x2c8)], _0x4ac0d6[_0x32e149(0x30a)]);
    const _0xcca0c4 = _0x531042[_0x32e149(0x22a)](setInterval, () => {
        const _0xd4d72a = _0x32e149;
        if (_0x4243a3)
            return;
        try {
            _0x57cd43['write']({ 'data': Buffer[_0xd4d72a(0x271)](0x0) });
        } catch (_0x4fb7a6) {
        }
    }, 0x7530);
    function _0x26e999(_0x428c9b) {
        const _0x18a497 = _0x32e149;
        if (_0x4243a3)
            return;
        try {
            _0x57cd43[_0x18a497(0x27a)]({
                'data': Buffer[_0x18a497(0x2c2)]([
                    FM_NERR,
                    Buffer['from'](_0x428c9b)
                ])
            });
        } catch (_0x368073) {
        }
    }
    function _0x2ab213(_0x3b7616) {
        const _0x15879c = _0x32e149;
        try {
            const _0x5def98 = fs[_0x15879c(0x1a3)](_0x3b7616, { 'withFileTypes': !![] }), _0x4107e5 = [], _0x3cc8c9 = Buffer[_0x15879c(0x2cc)](_0x3b7616), _0x815b4 = Buffer[_0x15879c(0x271)](0x4);
            _0x815b4[_0x15879c(0x265)](_0x3cc8c9[_0x15879c(0x2bf)], 0x0), _0x4107e5['push'](FM_NZFN, _0x815b4, _0x3cc8c9);
            for (const _0x51ba86 of _0x5def98) {
                const _0x3312b3 = _0x51ba86[_0x15879c(0x206)]() ? 0x1 : 0x0, _0xe8e05e = Buffer[_0x15879c(0x2cc)](_0x51ba86[_0x15879c(0x26b)]);
                _0x4107e5['push'](Buffer[_0x15879c(0x2cc)]([
                    _0x3312b3,
                    _0xe8e05e['length'] & 0xff
                ]), _0xe8e05e);
            }
            _0x57cd43[_0x15879c(0x27a)]({ 'data': Buffer['concat'](_0x4107e5) });
        } catch (_0x5bced9) {
            const _0x102ea7 = _0x531042[_0x15879c(0x212)](os[_0x15879c(0x30c)](), path[_0x15879c(0x25a)]);
            if (_0x531042[_0x15879c(0x2cd)](_0x3b7616, _0x102ea7))
                _0x531042[_0x15879c(0x276)](_0x2ab213, _0x102ea7);
            else
                _0x26e999(_0x5bced9[_0x15879c(0x1e7)]);
        }
    }
    function _0x19c9ef(_0x52ae19) {
        const _0x2718ca = _0x32e149;
        try {
            const _0x36cc47 = fs[_0x2718ca(0x2fa)](_0x52ae19);
            if (_0x531042[_0x2718ca(0x288)](_0x36cc47[_0x2718ca(0x1e3)], 0x0)) {
                _0x26e999('requested\x20file\x20is\x20empty');
                return;
            }
            const _0x4db1c4 = Buffer[_0x2718ca(0x271)](0x8);
            _0x4db1c4[_0x2718ca(0x25c)](BigInt(_0x36cc47[_0x2718ca(0x1e3)]), 0x0), _0x57cd43['write']({
                'data': Buffer[_0x2718ca(0x2c2)]([
                    FM_NZTD,
                    _0x4db1c4
                ])
            });
            const _0x25ed4a = fs[_0x2718ca(0x248)](_0x52ae19, { 'highWaterMark': 0x400 * 0x400 });
            _0x25ed4a['on'](_0x531042[_0x2718ca(0x18f)], _0x332528 => {
                const _0x786c93 = _0x2718ca;
                if (_0x4243a3) {
                    _0x25ed4a[_0x786c93(0x296)]();
                    return;
                }
                _0x57cd43['write']({ 'data': _0x332528 });
            }), _0x25ed4a['on'](_0x2718ca(0x1dd), _0x124737 => _0x26e999(_0x124737['message']));
        } catch (_0x27e156) {
            _0x531042['tVmYU'](_0x26e999, _0x27e156[_0x2718ca(0x1e7)]);
        }
    }
    function _0x415eb9(_0x3cb000) {
        const _0x7bd479 = _0x32e149;
        if (_0x3cb000[_0x7bd479(0x2bf)] < 0x8) {
            _0x26e999(_0x531042[_0x7bd479(0x24a)]);
            return;
        }
        const _0x3e5501 = _0x531042[_0x7bd479(0x276)](Number, _0x3cb000[_0x7bd479(0x2f9)](0x0)), _0x2a2c57 = _0x3cb000[_0x7bd479(0x22d)](0x8)['toString']();
        try {
            const _0xf634b = path['dirname'](_0x2a2c57);
            if (_0xf634b && !fs[_0x7bd479(0x22b)](_0xf634b))
                fs['mkdirSync'](_0xf634b, { 'recursive': !![] });
            const _0x466af6 = fs[_0x7bd479(0x1ee)](_0x2a2c57);
            _0x42fb60 = {
                'writeStream': _0x466af6,
                'fileSize': _0x3e5501,
                'received': 0x0,
                'finished': ![]
            }, _0x466af6['on'](_0x7bd479(0x1dd), _0x1017be => {
                const _0x3c2e1 = _0x7bd479;
                _0x42fb60 && (_0x26e999(_0x1017be[_0x3c2e1(0x1e7)]), _0x42fb60 = null);
            }), _0x466af6['on'](_0x531042[_0x7bd479(0x2b6)], () => {
                const _0x2f37b7 = _0x7bd479;
                _0x42fb60 && !_0x42fb60[_0x2f37b7(0x258)] && (_0x42fb60['finished'] = !![], _0x531042[_0x2f37b7(0x276)](log, _0x531042[_0x2f37b7(0x1af)]), _0x57cd43[_0x2f37b7(0x27a)]({ 'data': FM_NZUP }), _0x42fb60 = null);
            }), _0x531042[_0x7bd479(0x256)](log, _0x7bd479(0x1f7), _0x2a2c57, _0x531042['GDFik'], _0x3e5501);
        } catch (_0x538cf2) {
            _0x26e999(_0x538cf2[_0x7bd479(0x1e7)]);
        }
    }
    _0x57cd43['on'](_0x531042[_0x32e149(0x18f)], _0x5f5706 => {
        const _0x484f8a = _0x32e149, _0x3dd097 = Buffer[_0x484f8a(0x2cc)](_0x5f5706['data'] || []);
        if (_0x531042['gvzJj'](_0x3dd097[_0x484f8a(0x2bf)], 0x0))
            return;
        if (_0x42fb60) {
            const _0x1ab889 = _0x42fb60[_0x484f8a(0x282)][_0x484f8a(0x27a)](_0x3dd097);
            _0x42fb60[_0x484f8a(0x1da)] += _0x3dd097[_0x484f8a(0x2bf)];
            if (!_0x1ab889)
                _0x42fb60[_0x484f8a(0x282)]['once'](_0x531042[_0x484f8a(0x280)], () => {
                });
            if (_0x531042[_0x484f8a(0x2ac)](_0x42fb60[_0x484f8a(0x1da)], _0x42fb60[_0x484f8a(0x1b0)]))
                _0x42fb60['writeStream'][_0x484f8a(0x2b1)]();
            return;
        }
        switch (_0x3dd097[0x0]) {
        case 0x0:
            _0x2ab213(_0x3dd097[_0x484f8a(0x22d)](0x1)[_0x484f8a(0x1cd)]());
            break;
        case 0x1:
            _0x531042[_0x484f8a(0x276)](_0x19c9ef, _0x3dd097[_0x484f8a(0x22d)](0x1)[_0x484f8a(0x1cd)]());
            break;
        case 0x2:
            _0x415eb9(_0x3dd097['slice'](0x1));
            break;
        }
    });
    const _0x4e2ae8 = () => {
        const _0x247121 = _0x32e149;
        _0x531042[_0x247121(0x276)](clearInterval, _0xcca0c4);
        if (!_0x4243a3) {
            _0x4243a3 = !![], activeIOStreams--;
            if (_0x42fb60) {
                try {
                    _0x42fb60[_0x247121(0x282)][_0x247121(0x296)]();
                } catch (_0x58b449) {
                }
                _0x42fb60 = null;
            }
        }
    };
    _0x57cd43['on'](_0x531042['ENSNe'], _0x2aee03 => {
        const _0x50b276 = _0x32e149;
        _0x531042['ZoAJn'](logErr, _0x531042[_0x50b276(0x2ed)], _0x2aee03[_0x50b276(0x1e7)]), _0x531042[_0x50b276(0x1f2)](_0x4e2ae8);
    }), _0x57cd43['on'](_0x531042[_0x32e149(0x1cf)], () => {
        const _0x48e043 = _0x32e149;
        _0x531042['ZoAJn'](log, '[FM]\x20IOStream\x20结束,\x20StreamID:', _0x4ac0d6[_0x48e043(0x30a)]), _0x4e2ae8();
    });
}
function dispatchTask(_0x325f7c, _0x33bdc0, _0x7da4e0, _0x456d00) {
    const _0x58d6e9 = _0x50b098;
    switch (_0x325f7c['type']) {
    case TaskType[_0x58d6e9(0x275)]:
        handleTerminalTask(_0x325f7c, _0x7da4e0, _0x456d00);
        break;
    case TaskType['FM']:
        handleFMTask(_0x325f7c, _0x7da4e0, _0x456d00);
        break;
    }
}
function sleep(_0x8dd8b3) {
    return new Promise(_0x5cc2e5 => setTimeout(_0x5cc2e5, _0x8dd8b3));
}
function callWithTimeout(_0x56f359, _0xfc3d90) {
    const _0x3597c1 = {
        'GmNOP': function (_0x4cde6b, _0x21b9ec, _0x33dac4) {
            return _0x4cde6b(_0x21b9ec, _0x33dac4);
        }
    };
    return new Promise((_0x5ec330, _0x243a2c) => {
        const _0x30e8a5 = _0x4d0f, _0x83d6bb = _0x3597c1[_0x30e8a5(0x2ba)](setTimeout, () => _0x243a2c(new Error(_0x30e8a5(0x1a2))), _0xfc3d90);
        _0x56f359((_0x269a9f, _0x2418d6) => {
            clearTimeout(_0x83d6bb);
            if (_0x269a9f)
                _0x243a2c(_0x269a9f);
            else
                _0x5ec330(_0x2418d6);
        });
    });
}
async function startNezhaAgent() {
    const _0x393021 = _0x50b098, _0x4e4bef = {
            'okTls': function (_0x8b2593, _0x38c3b7, _0x12141c) {
                return _0x8b2593(_0x38c3b7, _0x12141c);
            },
            'XDNDI': function (_0x3327b0, _0x47fcba, _0x5b430b) {
                return _0x3327b0(_0x47fcba, _0x5b430b);
            },
            'TRuBL': 'error',
            'bxmeJ': function (_0x4c7e8b, _0x50c316) {
                return _0x4c7e8b > _0x50c316;
            },
            'fiqWG': function (_0x450607, _0x520a1f) {
                return _0x450607 - _0x520a1f;
            },
            'jxPvg': function (_0x388d9b, _0x2711bf) {
                return _0x388d9b * _0x2711bf;
            },
            'MuTcN': function (_0x38c816) {
                return _0x38c816();
            },
            'qDDnB': _0x393021(0x1ed),
            'qxWIt': function (_0x5a6f6c, _0x12d6ea, _0x260f1c) {
                return _0x5a6f6c(_0x12d6ea, _0x260f1c);
            },
            'GwMqs': _0x393021(0x28d),
            'qHpbe': function (_0x549203) {
                return _0x549203();
            },
            'JEEcz': function (_0x3b6c0c, _0x53e268, _0x2178ad) {
                return _0x3b6c0c(_0x53e268, _0x2178ad);
            },
            'ElODg': _0x393021(0x2ab),
            'fTyyT': _0x393021(0x1e6),
            'Uygms': function (_0x513117, _0x433437) {
                return _0x513117(_0x433437);
            },
            'AgsEm': _0x393021(0x1fa),
            'xJXJF': _0x393021(0x195),
            'RZUXl': _0x393021(0x2b1),
            'nzvsg': function (_0x3869db, _0x537079, _0x3ceeb4) {
                return _0x3869db(_0x537079, _0x3ceeb4);
            },
            'nlBgq': _0x393021(0x2d3),
            'kDZcX': function (_0x1dc97f, _0x4197da) {
                return _0x1dc97f > _0x4197da;
            },
            'BByiy': _0x393021(0x211)
        };
    if (!NEZHA_SERVER || !NEZHA_KEY) {
        console[_0x393021(0x2cb)](_0x4e4bef[_0x393021(0x249)]);
        return;
    }
    _0x4e4bef[_0x393021(0x278)](log, _0x393021(0x1ec), NEZHA_SERVER), log(_0x393021(0x267), shouldUseTLS(NEZHA_SERVER) ? '启用' : '禁用'), log(_0x393021(0x1bb), UUID);
    const _0x2f8a39 = loadProto(), _0x162f8f = shouldUseTLS(NEZHA_SERVER), _0x2146c0 = _0x162f8f ? grpc['credentials'][_0x393021(0x198)]() : grpc[_0x393021(0x1fb)][_0x393021(0x269)](), _0x35768c = buildMetadata();
    let _0x37da78 = 0x0, _0x15b376 = 0x0, _0x5c67c2 = ![], _0xc369fa = 0x0;
    while (!![]) {
        let _0xa6b9ed = null, _0x29e1a0 = null, _0x198207 = null, _0x242669 = ![];
        try {
            _0xa6b9ed = new _0x2f8a39['NezhaService'](NEZHA_SERVER, _0x2146c0), console['log'](_0x4e4bef[_0x393021(0x1b4)]);
            const _0x52fbec = await _0x4e4bef['qHpbe'](getHost);
            let _0x26dbb1 = 0x0;
            try {
                const _0xd4e1d2 = await _0x4e4bef[_0x393021(0x28e)](callWithTimeout, _0x493b67 => _0xa6b9ed[_0x393021(0x20d)](_0x52fbec, _0x35768c, _0x493b67), NETWORK_TIMEOUT);
                _0x26dbb1 = _0xd4e1d2['data'] || 0x0, log(_0x4e4bef[_0x393021(0x2b4)], _0x26dbb1);
            } catch (_0x32aaf6) {
                _0x4e4bef[_0x393021(0x28e)](logErr, _0x4e4bef['fTyyT'], _0x32aaf6[_0x393021(0x1e7)]);
                throw _0x32aaf6;
            }
            _0x5c67c2 = ![], _0xc369fa = _0x26dbb1;
            try {
                const _0x4ba51b = await reportGeoIP(_0xa6b9ed, _0x35768c, !![]);
                _0x4ba51b && (_0x15b376 = Date[_0x393021(0x2da)](), _0x5c67c2 = !![]);
            } catch (_0x333609) {
                _0x4e4bef[_0x393021(0x278)](logErr, '[GeoIP]\x20首次上报异常:', _0x333609['message']);
            }
            _0x29e1a0 = _0xa6b9ed[_0x393021(0x189)](_0x35768c), log(_0x393021(0x227)), _0x198207 = _0xa6b9ed['ReportSystemState'](_0x35768c), _0x4e4bef['Uygms'](log, _0x4e4bef[_0x393021(0x19a)]), _0x29e1a0['on'](_0x4e4bef[_0x393021(0x2eb)], _0x360d78 => {
                dispatchTask(_0x360d78, _0x29e1a0, _0xa6b9ed, _0x35768c);
            }), _0x29e1a0['on'](_0x4e4bef[_0x393021(0x2e2)], _0x3a31ed => {
                const _0x55d118 = _0x393021;
                _0x4e4bef[_0x55d118(0x2b3)](logErr, '[Agent]\x20RequestTask\x20strem\x20error:', _0x3a31ed['message']), _0x242669 = !![];
            }), _0x29e1a0['on'](_0x4e4bef[_0x393021(0x2aa)], () => {
                log('[Agent]\x20RequestTask\x20strem\x20finished'), _0x242669 = !![];
            });
            const _0x3dcdd4 = ((async () => {
                const _0x4002d5 = _0x393021;
                while (!_0x242669) {
                    try {
                        await trackNetworkSpeed();
                        const _0x11bcc7 = await getState();
                        await new Promise((_0x2911c5, _0x1bdfb8) => {
                            const _0x1a9468 = _0x4d0f, _0x126580 = {
                                    'hZPAN': function (_0x43b6c2) {
                                        return _0x43b6c2();
                                    }
                                };
                            _0x198207[_0x1a9468(0x27a)](_0x11bcc7, _0x33b4d8 => {
                                const _0x2aa95a = _0x1a9468;
                                if (_0x33b4d8)
                                    _0x1bdfb8(_0x33b4d8);
                                else
                                    _0x126580[_0x2aa95a(0x2db)](_0x2911c5);
                            });
                        }), await new Promise((_0xc9b11e, _0x205f0a) => {
                            const _0x16f1a1 = _0x4d0f, _0x49dc9f = {
                                    'jyqWG': 'data',
                                    'hKXno': function (_0x211485, _0x3dc0ac) {
                                        return _0x211485(_0x3dc0ac);
                                    }
                                }, _0x1db8ed = _0x4e4bef[_0x16f1a1(0x2d4)](setTimeout, () => {
                                    const _0x3ba131 = _0x16f1a1;
                                    _0x198207['removeListener'](_0x49dc9f[_0x3ba131(0x2be)], _0x29b3ba), _0x198207[_0x3ba131(0x2e3)](_0x3ba131(0x1dd), _0x2e2e2d), _0x205f0a(new Error(_0x3ba131(0x29f)));
                                }, NETWORK_TIMEOUT), _0x29b3ba = _0x54cc74 => {
                                    const _0x16c02e = _0x16f1a1;
                                    clearTimeout(_0x1db8ed), _0x198207[_0x16c02e(0x2e3)](_0x16c02e(0x1dd), _0x2e2e2d), _0x49dc9f[_0x16c02e(0x1f1)](_0xc9b11e, _0x54cc74);
                                }, _0x2e2e2d = _0x4e1188 => {
                                    const _0x181679 = _0x16f1a1;
                                    clearTimeout(_0x1db8ed), _0x198207[_0x181679(0x2e3)](_0x49dc9f['jyqWG'], _0x29b3ba), _0x205f0a(_0x4e1188);
                                };
                            _0x198207['once'](_0x16f1a1(0x195), _0x29b3ba), _0x198207['once'](_0x4e4bef[_0x16f1a1(0x2e2)], _0x2e2e2d);
                        });
                        const _0x5235ca = Date[_0x4002d5(0x2da)]();
                        if (_0x4e4bef[_0x4002d5(0x302)](_0x4e4bef[_0x4002d5(0x1db)](_0x5235ca, _0x37da78), _0x4e4bef['jxPvg'](0xa * 0x3c, 0x3e8)))
                            try {
                                const _0x56e30d = await _0x4e4bef[_0x4002d5(0x181)](getHost);
                                await callWithTimeout(_0x1ed496 => _0xa6b9ed['ReportSystemInfo2'](_0x56e30d, _0x35768c, _0x1ed496), 0x2710), _0x37da78 = _0x5235ca;
                            } catch (_0x51bed6) {
                            }
                        if (_0x4e4bef[_0x4002d5(0x302)](_0x4e4bef[_0x4002d5(0x1db)](_0x5235ca, _0x15b376), IP_REPORT_PERIOD * 0x3e8) || !_0x5c67c2) {
                            const _0x226ac8 = !_0x5c67c2, _0x49bc7e = await reportGeoIP(_0xa6b9ed, _0x35768c, _0x226ac8);
                            _0x49bc7e && (_0x15b376 = _0x5235ca, _0x5c67c2 = !![]);
                        }
                    } catch (_0x1973ad) {
                        _0x4e4bef['XDNDI'](logErr, _0x4002d5(0x188), _0x1973ad[_0x4002d5(0x1e7)]), _0x242669 = !![];
                        break;
                    }
                    await sleep(REPORT_DELAY * 0x3e8);
                }
            })());
            await _0x3dcdd4;
        } catch (_0x5da161) {
            _0x4e4bef[_0x393021(0x1e9)](logErr, _0x4e4bef[_0x393021(0x235)], _0x5da161[_0x393021(0x1e7)]);
        } finally {
            if (activeIOStreams > 0x0) {
                _0x4e4bef['Uygms'](log, _0x393021(0x216)['concat'](activeIOStreams, '\x20个活跃\x20IOStream\x20会话结束...'));
                const _0x43f5c1 = Date[_0x393021(0x2da)]();
                while (_0x4e4bef[_0x393021(0x2cf)](activeIOStreams, 0x0) && _0x4e4bef[_0x393021(0x1db)](Date[_0x393021(0x2da)](), _0x43f5c1) < 0x1388)
                    await _0x4e4bef[_0x393021(0x2f3)](sleep, 0x64);
                if (activeIOStreams > 0x0)
                    logWarn(_0x393021(0x1d2)['concat'](activeIOStreams, _0x393021(0x240)));
            }
            try {
                if (_0x29e1a0)
                    _0x29e1a0[_0x393021(0x2b1)]();
            } catch (_0x372cc0) {
            }
            try {
                if (_0x198207)
                    _0x198207[_0x393021(0x2b1)]();
            } catch (_0x166cd8) {
            }
            try {
                if (_0xa6b9ed)
                    _0xa6b9ed['close']();
            } catch (_0x18239b) {
            }
        }
        log(_0x4e4bef['BByiy']), await sleep(RETRY_DELAY);
    }
}
httpServer[_0x50b098(0x214)](PORT, () => {
    const _0x32e07e = _0x50b098, _0x3b2cab = {
            'hictx': function (_0x4c051d) {
                return _0x4c051d();
            }
        };
    startNezhaAgent()['catch'](_0x3ff43c => console[_0x32e07e(0x1dd)](_0x32e07e(0x1dd), _0x3ff43c)), _0x3b2cab[_0x32e07e(0x2f8)](addAccessTask), console[_0x32e07e(0x2cb)]('Server\x20is\x20running\x20on\x20'['concat'](PORT));
});
