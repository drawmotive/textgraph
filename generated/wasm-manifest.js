export default {
  "schemaVersion": 1,
  "packageName": "@drawmotive/textgraph",
  "packageVersion": "0.3.7",
  "abiVersion": "1.0.0",
  "protocolVersion": 2,
  "runtimeModule": "wasm/dotnet.js",
  "bridge": {
    "assembly": "DrawMotive.TextGraph.Bridge.dll",
    "type": "DrawMotive.TextGraph.Bridge.Program",
    "info": "GetRuntimeInfo",
    "validate": "Validate",
    "execute": "Execute"
  },
  "rendering": {
    "theme": "wasm/themes.css",
    "fonts": [
      {
        "family": "Noto Sans",
        "asset": "wasm/NotoSans-Regular.ttf",
        "languages": [
          "en"
        ]
      },
      {
        "family": "Fuzzy Bubbles",
        "asset": "wasm/FuzzyBubbles-Regular.ttf",
        "languages": [
          "en"
        ]
      }
    ]
  },
  "targetFramework": "net11.0",
  "privateSource": {
    "commit": "de2b9e032be82f19f9e3bf75d64eb0497e768111",
    "project": "DrawMotive.TextGraph.Bridge"
  },
  "entryAssembly": "wasm/DrawMotive.TextGraph.Bridge.wasm",
  "runtimeWasm": "wasm/dotnet.native.wasm",
  "runtimeConfig": "wasm/DrawMotive.TextGraph.Bridge.runtimeconfig.json",
  "capabilities": [
    "abi-handshake",
    "textgraph-parser-link",
    "textgraph-validate-v1",
    "textgraph-render-v1",
    "textgraph-render-svg-v1",
    "textgraph-render-dark-v1",
    "textgraph-fonts-v1",
    "textgraph-font-inventory-v1",
    "textgraph-node-images-v1"
  ],
  "assets": [
    {
      "path": "wasm/DrawMotive.TextGraph.Bridge.runtimeconfig.json",
      "mediaType": "application/json",
      "bytes": 2543,
      "sha256": "07df2765945bba9b73f85fa329be11db865231a43941a3be58f32b02dc0bacbf"
    },
    {
      "path": "wasm/DrawMotive.TextGraph.Bridge.wasm",
      "mediaType": "application/wasm",
      "bytes": 103193,
      "sha256": "54802a99c73c41e4373aa05f883bb842a8482e346c909b7f707fcf9582de8c4f"
    },
    {
      "path": "wasm/ExCSS.wasm",
      "mediaType": "application/wasm",
      "bytes": 287513,
      "sha256": "412ad1cf710ae53f75db37ccaa38958dfe52ef19f1e3c7900521b46e798d7c8d"
    },
    {
      "path": "wasm/FuzzyBubbles-LICENSE.txt",
      "mediaType": "text/plain",
      "bytes": 4399,
      "sha256": "91807f6aa2acf563d9884889355f7b1da2e72aebf207b1aaadc2c11bb2ed2b29"
    },
    {
      "path": "wasm/FuzzyBubbles-Regular.ttf",
      "mediaType": "font/ttf",
      "bytes": 145008,
      "sha256": "0fcfecadb6cf574cb5009967a3da171471f7633de00d96cb4b86b3c6a6f61cca"
    },
    {
      "path": "wasm/Graphics.Core.wasm",
      "mediaType": "application/wasm",
      "bytes": 3404061,
      "sha256": "cba14c4778789c85748aa159a2959681f5208f1ff3cf1820323b527400829856"
    },
    {
      "path": "wasm/HarfBuzzSharp.wasm",
      "mediaType": "application/wasm",
      "bytes": 28441,
      "sha256": "6a41ada47a0d0d397e133a36f149fe5552009cd5e2e2852a103fe34b1a6f0bf8"
    },
    {
      "path": "wasm/Markdig.wasm",
      "mediaType": "application/wasm",
      "bytes": 310041,
      "sha256": "53c7f951aa57e6aababf0e3ceb5c1a3eb7f93d2564767f10011ae6ba58f35a02"
    },
    {
      "path": "wasm/Math.Core.wasm",
      "mediaType": "application/wasm",
      "bytes": 506137,
      "sha256": "dd1a159f1735c45e826a7e3d98ce0711d2938d84136e8416ac4056e0dc0d4121"
    },
    {
      "path": "wasm/MemoryPack.Core.wasm",
      "mediaType": "application/wasm",
      "bytes": 86809,
      "sha256": "7028ea47999699c4408e8610c2efbe99144b4baf52bf821bff1851c4991fc377"
    },
    {
      "path": "wasm/Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
      "mediaType": "application/wasm",
      "bytes": 17177,
      "sha256": "5ea63cf2df01fef5378c60ca20883b4e23d28a38ea0838aaf5ddf8cc66f907ea"
    },
    {
      "path": "wasm/Microsoft.Extensions.DependencyInjection.wasm",
      "mediaType": "application/wasm",
      "bytes": 47385,
      "sha256": "54f2433e1e72d8d43bcd3936123cc6e51de56730f13ccaa534aa6889afaf393a"
    },
    {
      "path": "wasm/Microsoft.Extensions.Logging.Abstractions.wasm",
      "mediaType": "application/wasm",
      "bytes": 19225,
      "sha256": "be8e36cb1fcd80e2d98d9815bf1cbee6a6ad3c7f372edbabe84775e75af25439"
    },
    {
      "path": "wasm/Microsoft.Extensions.Logging.wasm",
      "mediaType": "application/wasm",
      "bytes": 18713,
      "sha256": "9f6d5fcf372ad76c071ed95dd9503de4ee03e797ba7b106c7a13774e401a9f46"
    },
    {
      "path": "wasm/Microsoft.Extensions.Options.wasm",
      "mediaType": "application/wasm",
      "bytes": 17177,
      "sha256": "958c7f49548dc4fdb36259c960dfe98fc964b63a0a092f3df66abf4724fb50c2"
    },
    {
      "path": "wasm/Microsoft.Extensions.Primitives.wasm",
      "mediaType": "application/wasm",
      "bytes": 8473,
      "sha256": "56246f390f10e14c8a7d77ca83bd5fe21b18b3c63ad6883c614dc0cadfdf1ab8"
    },
    {
      "path": "wasm/Nanoid.wasm",
      "mediaType": "application/wasm",
      "bytes": 5401,
      "sha256": "b236ff2fd0df7876cc83aced95fd28e0d58abbae9630d5021e9c2a08b9094a0d"
    },
    {
      "path": "wasm/NotoSans-LICENSE.txt",
      "mediaType": "text/plain",
      "bytes": 4395,
      "sha256": "e2e177a32561584d4fc13aaa3cd8e53758a12910f013fe9ca125419111722029"
    },
    {
      "path": "wasm/NotoSans-Regular.ttf",
      "mediaType": "font/ttf",
      "bytes": 2049096,
      "sha256": "bfb7bb691513f12e734dc346c03a03f784912432d7e3fa8e56efcf906fe86b3d"
    },
    {
      "path": "wasm/R3.wasm",
      "mediaType": "application/wasm",
      "bytes": 9497,
      "sha256": "a01b28eeb7b4990353a1093f5df541647795ced47e15ca0291403b8baff7dbf4"
    },
    {
      "path": "wasm/RBush.wasm",
      "mediaType": "application/wasm",
      "bytes": 18713,
      "sha256": "aa9474d127392f08e6ca3c0d9400550909de8fd949a3c313db572b3d400c93a9"
    },
    {
      "path": "wasm/SkiaSharp.HarfBuzz.wasm",
      "mediaType": "application/wasm",
      "bytes": 6425,
      "sha256": "f05486aac9d865b9bc8a1d5274050753ba4cd40f58a2ffb131dd2e9702a6159f"
    },
    {
      "path": "wasm/SkiaSharp.wasm",
      "mediaType": "application/wasm",
      "bytes": 111385,
      "sha256": "dc08d268ead35798345daadf9a2b824daf323837f26ff68fab717212c995db46"
    },
    {
      "path": "wasm/System.Collections.Concurrent.wasm",
      "mediaType": "application/wasm",
      "bytes": 12569,
      "sha256": "b72e19f0f5c10904919e5ebd2b47aeaf89e7f2d568118044b9f77b63c78c8b44"
    },
    {
      "path": "wasm/System.Collections.Immutable.wasm",
      "mediaType": "application/wasm",
      "bytes": 103193,
      "sha256": "f492c6a49a4f3daeb52cefb04626e014d55c18b2f94d0db99d4d56bd3a4f240b"
    },
    {
      "path": "wasm/System.Collections.NonGeneric.wasm",
      "mediaType": "application/wasm",
      "bytes": 7961,
      "sha256": "7cc1d758302bc64f4dc611d2881bb66672b9e57dc4ffa9d43676d74b908515b1"
    },
    {
      "path": "wasm/System.Collections.Specialized.wasm",
      "mediaType": "application/wasm",
      "bytes": 10009,
      "sha256": "4a137e6f093865b20b7638bb8a911e5fe163d2e4d69bdefa5e3fa0f0e29a865d"
    },
    {
      "path": "wasm/System.Collections.wasm",
      "mediaType": "application/wasm",
      "bytes": 63769,
      "sha256": "09d7dfa929b8c2e9e6d2a87267bc5c2c80e2d14cd39380a01526384c4ac1cffd"
    },
    {
      "path": "wasm/System.ComponentModel.Primitives.wasm",
      "mediaType": "application/wasm",
      "bytes": 11033,
      "sha256": "3768869b9fe49e38f429baa8cabae64eebc5917ee5d6d699d63a9345388e37e1"
    },
    {
      "path": "wasm/System.ComponentModel.TypeConverter.wasm",
      "mediaType": "application/wasm",
      "bytes": 50969,
      "sha256": "950f488056acf02c133783381c3db605be51a6e5b8049acce307516c36e1b29f"
    },
    {
      "path": "wasm/System.ComponentModel.wasm",
      "mediaType": "application/wasm",
      "bytes": 4889,
      "sha256": "f23f146beac87adcedee90b973c6d17f764d9cd19301240787c2c305c3f8d25b"
    },
    {
      "path": "wasm/System.Console.wasm",
      "mediaType": "application/wasm",
      "bytes": 14617,
      "sha256": "6bd8aadc547fe06be7f17fc8db34b4aad18f9e7e26860be84767d2456d11f14d"
    },
    {
      "path": "wasm/System.IO.Pipelines.wasm",
      "mediaType": "application/wasm",
      "bytes": 5913,
      "sha256": "10d16e2035314850d233eceb8c890040b3f84f29554012280bf19b4d81439921"
    },
    {
      "path": "wasm/System.Linq.wasm",
      "mediaType": "application/wasm",
      "bytes": 108313,
      "sha256": "0db49802b40bfba7bf34354a11c67a4e2fd680d0f8ae14f4aefedd9b1637fb5b"
    },
    {
      "path": "wasm/System.Memory.wasm",
      "mediaType": "application/wasm",
      "bytes": 15641,
      "sha256": "d354da9ecafdacb596ce3a88dbcbdfb5bd98c7102fb2b7dde5aa82f9fbf5a18a"
    },
    {
      "path": "wasm/System.Net.Http.wasm",
      "mediaType": "application/wasm",
      "bytes": 140057,
      "sha256": "55aefdfe9e6895893c88c37a4b5d807a37c0164bf7d3562baeb42c5cffeaebd8"
    },
    {
      "path": "wasm/System.Net.Primitives.wasm",
      "mediaType": "application/wasm",
      "bytes": 7449,
      "sha256": "2d8ba51a997e27ac7c36499aa657d20641091f5cde86a25a539304cabecbc1a8"
    },
    {
      "path": "wasm/System.ObjectModel.wasm",
      "mediaType": "application/wasm",
      "bytes": 11545,
      "sha256": "ffc08aa90f479533f090628072d0a75c9abc3246d89a96335bc1f192c5ffe3bb"
    },
    {
      "path": "wasm/System.Private.CoreLib.wasm",
      "mediaType": "application/wasm",
      "bytes": 2197277,
      "sha256": "e4f7ff50ed9505e2ed6ae25131b5657d8ebf0a8c6dd8efb946860e19cd20286b"
    },
    {
      "path": "wasm/System.Private.Uri.wasm",
      "mediaType": "application/wasm",
      "bytes": 65817,
      "sha256": "79a5353f47acdffc43b260f1fee24f6951ee17932f66c8074763160265aa99b5"
    },
    {
      "path": "wasm/System.Private.Xml.Linq.wasm",
      "mediaType": "application/wasm",
      "bytes": 33561,
      "sha256": "fdde4d63b6ee15824809b8e4db899fac076eb90b32cf275b30692131001359fe"
    },
    {
      "path": "wasm/System.Private.Xml.wasm",
      "mediaType": "application/wasm",
      "bytes": 549657,
      "sha256": "cd7db7744dfde3f2a3539e2ea02fdc80e130e73d10f61213eba7e401e27422de"
    },
    {
      "path": "wasm/System.Runtime.InteropServices.JavaScript.wasm",
      "mediaType": "application/wasm",
      "bytes": 44313,
      "sha256": "3a15260d462cc7ff5e600bc88d6a6451dd652052280b2e7f7cefb9869ec022a4"
    },
    {
      "path": "wasm/System.Runtime.Numerics.wasm",
      "mediaType": "application/wasm",
      "bytes": 126745,
      "sha256": "ca8f987b60a6d2c4dae379983feecb8982af8e147b2ad4825bd120bc35f80a2f"
    },
    {
      "path": "wasm/System.Security.Cryptography.wasm",
      "mediaType": "application/wasm",
      "bytes": 23321,
      "sha256": "ac982fd1d31e389f84b23acec90d582553b8326443d02c60bdaf6bfff4eb8f8c"
    },
    {
      "path": "wasm/System.Text.Encodings.Web.wasm",
      "mediaType": "application/wasm",
      "bytes": 29465,
      "sha256": "63036fa419def40d95ebe4179d3c515538c79442673e2da6e92398354723f039"
    },
    {
      "path": "wasm/System.Text.Json.wasm",
      "mediaType": "application/wasm",
      "bytes": 311577,
      "sha256": "19af429626456dbb5cd553120c70c831bd0bd9ce8af717c1116de35525a5de8c"
    },
    {
      "path": "wasm/System.Text.RegularExpressions.wasm",
      "mediaType": "application/wasm",
      "bytes": 260377,
      "sha256": "505ce4b5715a066c45a12e9bb1156d7692a30aa7bf4326b1788e8b900ee42cdc"
    },
    {
      "path": "wasm/System.Xml.Linq.wasm",
      "mediaType": "application/wasm",
      "bytes": 4377,
      "sha256": "cf47f239c3fc47c68ca301de004f6dc5358525381f82a0643da69ff5a50d58a8"
    },
    {
      "path": "wasm/System.wasm",
      "mediaType": "application/wasm",
      "bytes": 4889,
      "sha256": "69c02db0be503f0caa8970b006ea2e0ba1b39df5f374a95f8bba81c0e6992720"
    },
    {
      "path": "wasm/ZstdSharp.wasm",
      "mediaType": "application/wasm",
      "bytes": 239897,
      "sha256": "628c1e98761a7631cc2ec130a2528f3c7bcf92d41e1db37c964299a434ed6bee"
    },
    {
      "path": "wasm/dotnet.boot.js",
      "mediaType": "text/javascript",
      "bytes": 12890,
      "sha256": "f78267621df76d847995a6c2e182b79530bfdd78c46c1251f5d915eeebcc4ddc"
    },
    {
      "path": "wasm/dotnet.js",
      "mediaType": "text/javascript",
      "bytes": 37061,
      "sha256": "8d717558393e2e62e6b2b41af7019209ad08768a57fa852fbaffc1348b2516cc"
    },
    {
      "path": "wasm/dotnet.native.js",
      "mediaType": "text/javascript",
      "bytes": 220070,
      "sha256": "5ef28ffa06ea2097d1a4e33a0a8e98117523e31ecb826ba8e83c4e6546ba344c"
    },
    {
      "path": "wasm/dotnet.native.wasm",
      "mediaType": "application/wasm",
      "bytes": 6920581,
      "sha256": "06b96c9d846fc7021ed583b3e1775bf81fee2844b613d9e9e83cae26232c28b9"
    },
    {
      "path": "wasm/dotnet.runtime.js",
      "mediaType": "text/javascript",
      "bytes": 198081,
      "sha256": "f60876941bd7d863bcd187098e2aa592f4ea7fb81e48bb29201742ddde37768d"
    },
    {
      "path": "wasm/main.mjs",
      "mediaType": "text/javascript",
      "bytes": 247,
      "sha256": "ffc1ff7690d9d44c0a96514b6be92229f6b6c376d45f6c71a56f4c26b3fec479"
    },
    {
      "path": "wasm/themes.css",
      "mediaType": "text/css",
      "bytes": 9036,
      "sha256": "8f7b8682c94fda13c8703a6495d19f7742e9e265712984eca038043ffc1b4053"
    }
  ]
};
