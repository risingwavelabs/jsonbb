window.BENCHMARK_DATA = {
  "lastUpdate": 1797407398640,
  "repoUrl": "https://github.com/risingwavelabs/jsonbb",
  "entries": {
    "Rust Benchmark": [
      {
        "commit": {
          "author": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "committer": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "distinct": true,
          "id": "f25173f91612d89e280e508cf77f51029590bff9",
          "message": "add Github Actions for benchmark\n\nSigned-off-by: Runji Wang <wangrunji0408@163.com>",
          "timestamp": "2023-11-12T20:24:44+08:00",
          "tree_id": "7366a1621a988f4da01eb72b8d228f80e245380e",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/f25173f91612d89e280e508cf77f51029590bff9"
        },
        "date": 1699792250702,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 7384641,
            "range": "± 62175",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 3790083,
            "range": "± 4253",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 2664647,
            "range": "± 1754",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 11714842,
            "range": "± 48710",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 3530403,
            "range": "± 4367",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 2021376,
            "range": "± 3723",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 224,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 157,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 170,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 74,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 42832,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 62,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 87,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 109,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 156,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "committer": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "distinct": true,
          "id": "f826d68fa58e839bfd01d718e2791ef99be48eb3",
          "message": "add `is_*` methods\n\nSigned-off-by: Runji Wang <wangrunji0408@163.com>",
          "timestamp": "2023-11-14T13:37:36+08:00",
          "tree_id": "fcc828aa87e30d04d448a8ba1d7dac053bece0d3",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/f826d68fa58e839bfd01d718e2791ef99be48eb3"
        },
        "date": 1699965837861,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 5748343,
            "range": "± 185751",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2807104,
            "range": "± 32388",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1861917,
            "range": "± 52370",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10561397,
            "range": "± 36606",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2707246,
            "range": "± 9711",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1523083,
            "range": "± 52004",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 212,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 157,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 153,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 39688,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 68,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 128,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 111,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 117,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 110,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 113,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "committer": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "distinct": true,
          "id": "e7c18e8b25f1a1072cca732ae6e030f00bf2fd62",
          "message": "revert the wrong change for `as_u64`...\n\nSigned-off-by: Runji Wang <wangrunji0408@163.com>",
          "timestamp": "2023-11-15T17:00:45+08:00",
          "tree_id": "5a7cc1ed48adcd54f318425f6a6caada100550d0",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/e7c18e8b25f1a1072cca732ae6e030f00bf2fd62"
        },
        "date": 1700039163967,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 5899389,
            "range": "± 85526",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2841507,
            "range": "± 128221",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1901200,
            "range": "± 14987",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10484887,
            "range": "± 55739",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2807906,
            "range": "± 20314",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1612606,
            "range": "± 32509",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 215,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 153,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 160,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 39747,
            "range": "± 180",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 68,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 131,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 114,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 117,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 106,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 113,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "committer": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "distinct": true,
          "id": "c270627b9374ec83094728e17634234ae0caee69",
          "message": "add doctest for `is_*` functions\n\nSigned-off-by: Runji Wang <wangrunji0408@163.com>",
          "timestamp": "2023-11-15T17:11:07+08:00",
          "tree_id": "56f77542cc68a36b01bce31ee6f1f990441b9b9f",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/c270627b9374ec83094728e17634234ae0caee69"
        },
        "date": 1700039777558,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 5868996,
            "range": "± 19711",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2785540,
            "range": "± 132865",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1885797,
            "range": "± 19605",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10467041,
            "range": "± 22209",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2816070,
            "range": "± 12662",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1654645,
            "range": "± 25151",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 214,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 154,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 159,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 39557,
            "range": "± 295",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 68,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 93,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 130,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 112,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 112,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "committer": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "distinct": true,
          "id": "a8c65e2eb960bbe2c5aedf90d44b86e6ae6f2dcc",
          "message": "fix clippy\n\nSigned-off-by: Runji Wang <wangrunji0408@163.com>",
          "timestamp": "2023-11-16T13:10:09+08:00",
          "tree_id": "a8a24220baefeef06a0e37d5fa5f3f7d5865c487",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/a8c65e2eb960bbe2c5aedf90d44b86e6ae6f2dcc"
        },
        "date": 1700111783353,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 32,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 5863853,
            "range": "± 28625",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2749554,
            "range": "± 17146",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1873559,
            "range": "± 22533",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10343516,
            "range": "± 25644",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2815250,
            "range": "± 19338",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1612753,
            "range": "± 34881",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 210,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 156,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 158,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 62,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 40276,
            "range": "± 227",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 129,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 108,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 114,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 110,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 110,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "committer": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "distinct": true,
          "id": "d9742a8d7794e9d8629666a6629bc2866650c1e2",
          "message": "add `NumberRef::to_number` and bump version to v0.1.3\n\nSigned-off-by: Runji Wang <wangrunji0408@163.com>",
          "timestamp": "2023-11-20T16:00:24+08:00",
          "tree_id": "92f64ff45ad521f26b8c6896753faa0abc9097de",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/d9742a8d7794e9d8629666a6629bc2866650c1e2"
        },
        "date": 1700467546745,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 33,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 3262258,
            "range": "± 57400",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1880427,
            "range": "± 18897",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 4921977,
            "range": "± 68822",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2800672,
            "range": "± 9690",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1587028,
            "range": "± 17202",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10551829,
            "range": "± 29350",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 209,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 155,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 151,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 39785,
            "range": "± 113",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 68,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 130,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 120,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 117,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 110,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 114,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "committer": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "distinct": true,
          "id": "d0c88bf5a5edd73ad36ac8e02d107daed2372e53",
          "message": "compress numbers\n\nSigned-off-by: Runji Wang <wangrunji0408@163.com>",
          "timestamp": "2023-12-20T23:46:58+08:00",
          "tree_id": "617f10c2b3891b3be24f21eed6aeed08712f1854",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/d0c88bf5a5edd73ad36ac8e02d107daed2372e53"
        },
        "date": 1703087552401,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 5862940,
            "range": "± 31407",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1895164,
            "range": "± 8754",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2811207,
            "range": "± 30410",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10294198,
            "range": "± 22517",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1299706,
            "range": "± 11367",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2201857,
            "range": "± 7150",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 223,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 155,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 159,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 39960,
            "range": "± 131",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 68,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 93,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 132,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 112,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 115,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 105,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 115,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2fa9f9a6a3718fbf5e408c9f186c8711c26ecdc0",
          "message": "fix unaligned pointer access (#4)\n\n* fix unaligned pointer access\r\n\r\nSigned-off-by: Runji Wang <wangrunji0408@163.com>\r\n\r\n* test against nightly toolchain in CI\r\n\r\nSigned-off-by: Runji Wang <wangrunji0408@163.com>\r\n\r\n* release v0.1.4\r\n\r\nSigned-off-by: Runji Wang <wangrunji0408@163.com>\r\n\r\n* Update src/partial_eq.rs\r\n\r\nCo-authored-by: Croxx <mrcroxx@outlook.com>\r\n\r\n---------\r\n\r\nSigned-off-by: Runji Wang <wangrunji0408@163.com>\r\nCo-authored-by: Croxx <mrcroxx@outlook.com>",
          "timestamp": "2024-04-11T15:38:20+08:00",
          "tree_id": "d268c84944e43fd46c4203068763b3a78f7b7896",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/2fa9f9a6a3718fbf5e408c9f186c8711c26ecdc0"
        },
        "date": 1712821408763,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 6084557,
            "range": "± 17541",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2676853,
            "range": "± 10816",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1899989,
            "range": "± 17903",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 9731708,
            "range": "± 17866",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2199096,
            "range": "± 66137",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1343371,
            "range": "± 17111",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 208,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 152,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 155,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 42640,
            "range": "± 94",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 69,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 172,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 123,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 132,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 109,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 111,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xxchan22f@gmail.com",
            "name": "xxchan",
            "username": "xxchan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc93534cc38a11ca01da5fbe32eb53d09350e54b",
          "message": "Do not take `self` for `Value::is_*` methods. (#5)\n\n* Do not take `self` for `Value::is_*` methods.\r\n\r\nSigned-off-by: xxchan <xxchan22f@gmail.com>\r\n\r\n* fix clippy\r\n\r\nSigned-off-by: xxchan <xxchan22f@gmail.com>\r\n\r\n* bump version\r\n\r\nSigned-off-by: xxchan <xxchan22f@gmail.com>\r\n\r\n---------\r\n\r\nSigned-off-by: xxchan <xxchan22f@gmail.com>",
          "timestamp": "2024-05-27T17:22:30+08:00",
          "tree_id": "f4f85a6c7077d792b164c69eb9ff5ca9606548a0",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/bc93534cc38a11ca01da5fbe32eb53d09350e54b"
        },
        "date": 1716802052983,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1879971,
            "range": "± 26455",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 6169003,
            "range": "± 32297",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2755556,
            "range": "± 15061",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1239637,
            "range": "± 11850",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10078414,
            "range": "± 17998",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2175336,
            "range": "± 9389",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 218,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 151,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 155,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 53,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 42649,
            "range": "± 265",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 127,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 175,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 120,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 128,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 109,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 114,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wangrunji0408@163.com",
            "name": "Runji Wang",
            "username": "wangrunji0408"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9aa2b9272f379663616908186f35e6bbb2a2928",
          "message": "introduce StringRef to prevent unsafe memory access (#7)",
          "timestamp": "2025-08-24T11:55:32+07:00",
          "tree_id": "8412ba0ef4ebdd1e6df67e3027448f029510c160",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/f9aa2b9272f379663616908186f35e6bbb2a2928"
        },
        "date": 1756011639178,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 3139531,
            "range": "± 22417",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 5234089,
            "range": "± 13187",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1713726,
            "range": "± 27110",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2806800,
            "range": "± 26471",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10210761,
            "range": "± 42705",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1613245,
            "range": "± 64125",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 161,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 67252,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 124,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 196,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 156,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 113,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "i@bugenzhao.com",
            "name": "Bugen Zhao",
            "username": "BugenZhao"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d13b9934ab72e6a330e2706fa96c63a81055983c",
          "message": "add `ValueRef::to_raw_parts` and `ValueRef::from_raw_parts` (#10)",
          "timestamp": "2025-09-26T18:03:13+08:00",
          "tree_id": "35b55333721bade6aca4ddbe019844102741ec2a",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/d13b9934ab72e6a330e2706fa96c63a81055983c"
        },
        "date": 1758881300061,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 6146506,
            "range": "± 15677",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1743123,
            "range": "± 13445",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2847937,
            "range": "± 7350",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10303269,
            "range": "± 22705",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1517210,
            "range": "± 18193",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2651400,
            "range": "± 17192",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 168,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 142,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 67710,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 70,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 122,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 195,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 156,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 100,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 115,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "i@bugenzhao.com",
            "name": "Bugen Zhao",
            "username": "BugenZhao"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a629754a52f1483ca728076623822165c25488f6",
          "message": "introduce `float_roundtrip` feature with passed roundtrip fuzz test (#11)",
          "timestamp": "2025-10-22T15:06:48+08:00",
          "tree_id": "c07accf103642d72fa41641d7484c8f80f77b0af",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/a629754a52f1483ca728076623822165c25488f6"
        },
        "date": 1761117122384,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 6179696,
            "range": "± 15950",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1764682,
            "range": "± 14184",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2763183,
            "range": "± 46610",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 10149532,
            "range": "± 26692",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1491091,
            "range": "± 14698",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2628647,
            "range": "± 5074",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 162,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 148,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 69750,
            "range": "± 1847",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 75,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 114,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 188,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 152,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 98,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 112,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "i@bugenzhao.com",
            "name": "Bugen Zhao",
            "username": "BugenZhao"
          },
          "committer": {
            "email": "i@bugenzhao.com",
            "name": "Bugen Zhao",
            "username": "BugenZhao"
          },
          "distinct": true,
          "id": "ea5f9f98bcb41b3e41be8d0335507e271b85bddb",
          "message": "release v0.2.2\n\nSigned-off-by: Bugen Zhao <i@bugenzhao.com>",
          "timestamp": "2025-10-22T17:48:45+08:00",
          "tree_id": "f6bde14627a59fda7544fc9b74dc029a9d0f46ad",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/ea5f9f98bcb41b3e41be8d0335507e271b85bddb"
        },
        "date": 1761126862260,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 5455242,
            "range": "± 19399",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1557171,
            "range": "± 14196",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2250472,
            "range": "± 14464",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 9039591,
            "range": "± 50553",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1233274,
            "range": "± 16307",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2228073,
            "range": "± 3534",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 115,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 123,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 54180,
            "range": "± 398",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 180,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 129,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 128,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yinmingzhuo@gmail.com",
            "name": "Mingzhuo Yin",
            "username": "silver-ymz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe8c16935b196d3fb633ea5172325517067a0fb9",
          "message": "feat: support rollback in Builder (#13)\n\n* feat: support rollback in Builder\n\nSigned-off-by: Mingzhuo Yin <yinmingzhuo@gmail.com>\n\n* remove crc32 checksum\n\nSigned-off-by: Mingzhuo Yin <yinmingzhuo@gmail.com>\n\n* remove unsafe mark\n\nSigned-off-by: Mingzhuo Yin <yinmingzhuo@gmail.com>\n\n---------\n\nSigned-off-by: Mingzhuo Yin <yinmingzhuo@gmail.com>",
          "timestamp": "2025-11-14T16:17:59+08:00",
          "tree_id": "a081f562b9961656f9557e6bf09791c5db9bddf7",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/fe8c16935b196d3fb633ea5172325517067a0fb9"
        },
        "date": 1763108603317,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 6327693,
            "range": "± 154660",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1674087,
            "range": "± 12892",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2622964,
            "range": "± 36098",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 9021628,
            "range": "± 15993",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1596110,
            "range": "± 24649",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2761495,
            "range": "± 94842",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 162,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 142,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 67494,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 208,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 167,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 155,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 100,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 117,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "yinmingzhuo@gmail.com",
            "name": "Mingzhuo Yin",
            "username": "silver-ymz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9fe1368211396268a226ccbb4d3d821b8beb1a1",
          "message": "release v0.2.3 (#14)",
          "timestamp": "2025-11-14T16:43:48+08:00",
          "tree_id": "ba793cabb4b26a1750c0f4cae716f9c9462bfda3",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/d9fe1368211396268a226ccbb4d3d821b8beb1a1"
        },
        "date": 1763110139584,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 6330647,
            "range": "± 32587",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1708547,
            "range": "± 14371",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2709085,
            "range": "± 8395",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 9488458,
            "range": "± 21603",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1586176,
            "range": "± 15372",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 2779544,
            "range": "± 107300",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 160,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 142,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 69170,
            "range": "± 203",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 135,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 208,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 165,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 161,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 119,
            "range": "± 3",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xiangjin@risingwave-labs.com",
            "name": "Xiangjin",
            "username": "xiangjinwu"
          },
          "committer": {
            "email": "xiangjin@risingwave-labs.com",
            "name": "Xiangjin",
            "username": "xiangjinwu"
          },
          "distinct": true,
          "id": "d4480d85da4a4d317034b42b70eae67d5bf76c06",
          "message": "release v0.2.4",
          "timestamp": "2026-11-05T12:02:41+08:00",
          "tree_id": "b15c894ff0de8cfe22db683436af5096b1b4ec00",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/d4480d85da4a4d317034b42b70eae67d5bf76c06"
        },
        "date": 1793852221562,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 3724864,
            "range": "± 253211",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 1606884,
            "range": "± 47716",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 856438,
            "range": "± 27391",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 5029282,
            "range": "± 335581",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 1166439,
            "range": "± 73266",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 671022,
            "range": "± 54552",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 102,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 81,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 92,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 52,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 37628,
            "range": "± 488",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 34,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 70,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 140,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 107,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 98,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 60,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 79,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xiangjin@risingwave-labs.com",
            "name": "Xiangjin",
            "username": "xiangjinwu"
          },
          "committer": {
            "email": "xiangjin@risingwave-labs.com",
            "name": "Xiangjin",
            "username": "xiangjinwu"
          },
          "distinct": true,
          "id": "26ac9c660bd42d9a4195ad85c541aec4d5ea99df",
          "message": "release v0.2.4",
          "timestamp": "2026-11-05T14:07:52+08:00",
          "tree_id": "7fcbaf855265b42bfc6b1ee2fe3fedb80d333e4c",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/26ac9c660bd42d9a4195ad85c541aec4d5ea99df"
        },
        "date": 1793859279208,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 5606439,
            "range": "± 27656",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 2310395,
            "range": "± 35209",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1640024,
            "range": "± 30361",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 7487103,
            "range": "± 271103",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 1932509,
            "range": "± 27581",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1104843,
            "range": "± 26069",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 143,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 117,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 126,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 34,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 71,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 56995,
            "range": "± 2178",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 101,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 183,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 135,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 121,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 77,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 132,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xiangjin@risingwave-labs.com",
            "name": "Xiangjin",
            "username": "xiangjinwu"
          },
          "committer": {
            "email": "xiangjin@risingwave-labs.com",
            "name": "Xiangjin",
            "username": "xiangjinwu"
          },
          "distinct": true,
          "id": "fd59758bce3613d3b0794b9dfe9a0d5e2ec253d4",
          "message": "edition 2024",
          "timestamp": "2026-11-05T14:42:08+08:00",
          "tree_id": "ba0318311fa226c2b845c71bc87e6b977ed582f7",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/fd59758bce3613d3b0794b9dfe9a0d5e2ec253d4"
        },
        "date": 1796887121764,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1147577,
            "range": "± 40262",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 4980575,
            "range": "± 82058",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 1908114,
            "range": "± 18556",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 1040584,
            "range": "± 6481",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 6648586,
            "range": "± 15900",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 1895800,
            "range": "± 94083",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 144,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 111,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 121,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 69,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 60252,
            "range": "± 709",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 101,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 171,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 133,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 120,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 75,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 82,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "268501654+maybe-vibe@users.noreply.github.com",
            "name": "maybe-vibe",
            "username": "maybe-vibe"
          },
          "committer": {
            "email": "xiangjin@risingwave-labs.com",
            "name": "Xiangjin",
            "username": "xiangjinwu"
          },
          "distinct": false,
          "id": "c1e8ff188128cc2647162ee40e8495d28d1a31d9",
          "message": "feat: expose bytes written so far via `Builder::buffer_len`",
          "timestamp": "2026-12-10T15:16:52+08:00",
          "tree_id": "1228aaeca0663b6b4a153e48fff84b9e58c4329c",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/c1e8ff188128cc2647162ee40e8495d28d1a31d9"
        },
        "date": 1797406877058,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1173206,
            "range": "± 10376",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 4946885,
            "range": "± 29532",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 1913438,
            "range": "± 77268",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 983717,
            "range": "± 10861",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 7304516,
            "range": "± 18921",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 1853706,
            "range": "± 39937",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 142,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 110,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 124,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 69,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 59696,
            "range": "± 358",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 100,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 169,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 132,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 122,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 74,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 79,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xiangjin@risingwave-labs.com",
            "name": "Xiangjin",
            "username": "xiangjinwu"
          },
          "committer": {
            "email": "xiangjin@risingwave-labs.com",
            "name": "Xiangjin",
            "username": "xiangjinwu"
          },
          "distinct": true,
          "id": "e8971f216dd5e4692a0b6019a092c68bc2f40cc1",
          "message": "release v0.2.5",
          "timestamp": "2026-12-16T15:38:55+08:00",
          "tree_id": "f7746eacb529010299310efe8f09630716021f0f",
          "url": "https://github.com/risingwavelabs/jsonbb/commit/e8971f216dd5e4692a0b6019a092c68bc2f40cc1"
        },
        "date": 1797407398340,
        "tool": "cargo",
        "benches": [
          {
            "name": "from_string/jsonbb",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_i64/jsonbb",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "from_f64/jsonbb",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter parse/jsonbb",
            "value": 1190170,
            "range": "± 11578",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog parse/jsonbb",
            "value": 1943559,
            "range": "± 16169",
            "unit": "ns/iter"
          },
          {
            "name": "canada parse/jsonbb",
            "value": 3980721,
            "range": "± 15230",
            "unit": "ns/iter"
          },
          {
            "name": "twitter to_string/jsonbb",
            "value": 755055,
            "range": "± 4561",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog to_string/jsonbb",
            "value": 1398554,
            "range": "± 6191",
            "unit": "ns/iter"
          },
          {
            "name": "canada to_string/jsonbb",
            "value": 6316830,
            "range": "± 17964",
            "unit": "ns/iter"
          },
          {
            "name": "hash/jsonbb",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "eq/jsonbb",
            "value": 102,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cmp/jsonbb",
            "value": 110,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json[i]/jsonbb",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "json['key']/jsonbb",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "[json['key'] for json in array]/jsonbb",
            "value": 40232,
            "range": "± 278",
            "unit": "ns/iter"
          },
          {
            "name": "canada->type index/jsonbb",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames index/jsonbb",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->areaNames->205705994 index/jsonbb",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "citm_catalog->topicNames->324846100 index/jsonbb",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "twitter->search_metadata->max_id_str index/jsonbb",
            "value": 95,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "json[path]/jsonbb",
            "value": 60,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "array_push/jsonbb",
            "value": 100,
            "range": "± 5",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}