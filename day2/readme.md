### luckyme@macdeMacBook-Pro counter % anchor test --skip-local-validator

```    Finished `release` profile [optimized] target(s) in 0.10s
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.08s
     Running unittests src/lib.rs (/Users/luckyme/Desktop/workspace/Web3/upchains/solana/day2/counter/target/debug/deps/counter-fec58fc1afdd6f4c)
Deploying cluster: http://127.0.0.1:8899
Upgrade authority: /Users/luckyme/.config/solana/id.json
Deploying program "counter"...
Program path: /Users/luckyme/Desktop/workspace/Web3/upchains/solana/day2/counter/target/deploy/counter.so...
Program Id: 2zuE2FmuhQiJVV2HASTWZTB1nm7njKxqNEDbfM5zKGw2

Signature: 258rTjZmjiwLcSZCBsTPearJUT2o9jKYo8id6PdieKAkxmgoeReiCP2pGMQUged9GN9vXnZs2eumFMtYQamGvraj

Deploy success

Found a 'test' script in the Anchor.toml. Running it as a test suite!

Running test suite: "/Users/luckyme/Desktop/workspace/Web3/upchains/solana/day2/counter/Anchor.toml"

yarn run v1.22.22
warning ../../../../../../../package.json: No license field
$ /Users/luckyme/Desktop/workspace/Web3/upchains/solana/day2/counter/node_modules/.bin/ts-mocha -p ./tsconfig.json -t 1000000 'tests/**/*.ts'
(node:60213) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///Users/luckyme/Desktop/workspace/Web3/upchains/solana/day2/counter/tests/counter.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /Users/luckyme/Desktop/workspace/Web3/upchains/solana/day2/counter/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)


  counter
初始化交易签名: 3wCiVmyLqwu67d3Lv7tktBLbMLnYNmpphqQiqEJmLCWzJ4CJnAQ6tMVMVfrNzX6H37ohpieoFMmXH2pcaPQgNzJP
✅ 计数器初始化成功，count = 0
    ✔ 初始化计数器账户 (466ms)
增加计数器交易签名: 52XcHoitCiZW3vZcQb5ZKYcm6UaF6QMZ15bqmhsYwH4Qw6hZfpnYqpF6aCXiSdxy8Qhd1jmKT5L4aqqGJ3RWpzNP
✅ 计数器增加成功，count = 1
    ✔ 增加计数器 (452ms)
✅ 连续增加 5 次成功，count 从 1 变为 6
    ✔ 多次增加计数器 (2280ms)
✅ 权限验证成功：非 authority 无法增加计数器
    ✔ 验证权限：非 authority 不能增加计数器
✅ 数据持久化验证成功
    ✔ 验证计数器数据持久化 (445ms)


  5 passing (4s)

✨  Done in 5.15s.
```